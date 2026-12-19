import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import {
  mediaUrl,
  readMediaFile,
  readMediaRecord,
  saveMediaRecord,
} from "@/mocks/admin/media/media-store";
import { missing } from "@/mocks/admin/media/upload-handlers";
import { fail, ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

// POST /admin/media/{id}/confirm: the photo is stored and may be put on a product.
export const confirmUpload: MockHandler = async (
  request,
  { store, params },
) => {
  const auth = await requireStaffPermission(store, request, "products.edit");
  if (!auth.ok) return auth.response;
  const id = params.id ?? "";
  const record = await readMediaRecord(store, id);
  if (!record || !(await readMediaFile(store, id))) return missing();
  await saveMediaRecord(store, id, { ...record, status: "ready" });
  return ok({
    mediaId: id,
    url: mediaUrl(id),
    width: record.width,
    height: record.height,
  });
};

// GET /media/{id} (public, mock only): the photo bytes for /api/media/{id}.
export const getMediaFile: MockHandler = async (
  _request,
  { store, params },
) => {
  const id = params.id ?? "";
  const record = await readMediaRecord(store, id);
  const file =
    record?.status === "ready" ? await readMediaFile(store, id) : undefined;
  return file ? ok(file) : fail(404, "NOT_FOUND", "No such photo.");
};
