import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { staffCatalogWrite } from "@/lib/api-handlers/admin/staff-catalog-write";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  mediaIdSchema,
  mediaSchema,
  uploadRequestSchema,
  uploadTargetSchema,
} from "@/validations/api/admin/media-schemas";

// Same origin + a role that edits products, categories, content, settings or promotions + the upload
// rate limit (shared by the three upload steps).
export const staffMediaWrite = (request: NextRequest, requestId: string) =>
  staffCatalogWrite(
    request,
    requestId,
    [
      "products.edit",
      "categories.edit",
      "media.create",
      "settings.edit",
      "promotions.create",
      "promotions.edit",
    ],
    RATE_LIMITS.adminMediaUpload,
  );

// POST /media/upload-url { contentType, bytes, width, height }: where to send one
// shrunk photo (D-168, D-264).
export async function staffUploadTarget(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const auth = await staffMediaWrite(request, requestId);
  if (!auth.ok) return auth.response;
  const parsed = uploadRequestSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const result = await callDataSource(
    {
      method: "POST",
      path: "/admin/media/upload-url",
      body: parsed.data,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    uploadTargetSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}

// POST /media/{id}/confirm: the server checks the stored photo.
export async function staffConfirmUpload(request: NextRequest, id: string) {
  const requestId = requestIdOf(request.headers);
  const auth = await staffMediaWrite(request, requestId);
  if (!auth.ok) return auth.response;
  if (!mediaIdSchema.safeParse(id).success) {
    return jsonErrorOf(404, "NOT_FOUND", "No such upload.", requestId);
  }
  const result = await callDataSource(
    {
      method: "POST",
      path: `/admin/media/${id}/confirm`,
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    mediaSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
