import { randomBytes } from "node:crypto";

import { PHOTO_UPLOAD_TYPE } from "@/constants/admin/media";
import { webpSize } from "@/lib/media/webp-size";
import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import {
  readMediaRecord,
  saveMediaFile,
  saveMediaRecord,
} from "@/mocks/admin/media/media-store";
import { fail, noContent, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import {
  mediaFileSchema,
  uploadRequestSchema,
} from "@/validations/api/admin/media-schemas";
import type { MockHandler } from "@/types/mocks/handler";

const UPLOAD_MINUTES = 15;
export const missing = () =>
  fail(404, "NOT_FOUND", "This upload does not exist.");
const rejected = () =>
  fail(422, "VALIDATION_FAILED", "This file is not the photo announced.");

// POST /admin/media/upload-url (products.edit): a place to send one shrunk photo (D-168).
export const createUploadTarget: MockHandler = async (
  request,
  { store, now },
) => {
  const auth = await requireStaffPermission(store, request, "products.edit");
  if (!auth.ok) return auth.response;
  const input = validateInput(uploadRequestSchema, request.body);
  if (!input.ok) return input.response;
  const mediaId = `med_${randomBytes(10).toString("hex")}`;
  const { bytes, width, height } = input.value;
  const record = { status: "pending" as const, bytes, width, height };
  await saveMediaRecord(
    store,
    mediaId,
    { ...record, createdAt: now.toISOString(), createdBy: auth.staff.id },
    UPLOAD_MINUTES * 60,
  );
  const expiresAt = new Date(now.getTime() + UPLOAD_MINUTES * 60_000);
  return ok({
    mediaId,
    upload: {
      url: `/admin/api/media/${mediaId}/upload`,
      method: "PUT",
      headers: { "Content-Type": PHOTO_UPLOAD_TYPE },
    },
    expiresAt: expiresAt.toISOString(),
  });
};

// PUT /admin/media/{id}/upload (mock storage): the bytes must be the WebP that was announced.
export const receiveUpload: MockHandler = async (
  request,
  { store, params },
) => {
  const auth = await requireStaffPermission(store, request, "products.edit");
  if (!auth.ok) return auth.response;
  const record = await readMediaRecord(store, params.id ?? "");
  if (record?.status !== "pending") return missing();
  const input = validateInput(mediaFileSchema, request.body);
  if (!input.ok) return input.response;
  const bytes = Buffer.from(input.value.data, "base64");
  const size = webpSize(bytes);
  if (
    bytes.length !== record.bytes ||
    size?.width !== record.width ||
    size.height !== record.height
  ) {
    return rejected();
  }
  await saveMediaFile(store, params.id ?? "", input.value);
  return noContent();
};
