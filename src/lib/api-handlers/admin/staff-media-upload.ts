import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { PHOTO_LIMITS, UPLOAD_TYPES } from "@/constants/admin/media";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { staffMediaWrite } from "@/lib/api-handlers/admin/staff-media";
import {
  jsonError,
  jsonErrorOf,
  jsonNoContent,
} from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { mediaIdSchema } from "@/validations/api/admin/media-schemas";

// PUT /media/{id}/upload (raw WebP bytes, or the PNG of the tab icon): the upload target unless the backend
// hands out its own storage address (MEDIA_DIRECT_UPLOAD there, D-288).
export async function staffMediaUpload(request: NextRequest, id: string) {
  const requestId = requestIdOf(request.headers);
  const auth = await staffMediaWrite(request, requestId);
  if (!auth.ok) return auth.response;
  const invalid = () =>
    jsonErrorOf(422, "VALIDATION_FAILED", "Send one WebP photo.", requestId);
  if (!mediaIdSchema.safeParse(id).success) return invalid();
  const type = UPLOAD_TYPES.find(
    (one) => one === request.headers.get("content-type"),
  );
  const length = Number(request.headers.get("content-length") ?? "0");
  if (!type || length > PHOTO_LIMITS.uploadBytes) return invalid();
  const bytes = Buffer.from(await request.arrayBuffer());
  if (bytes.length === 0 || bytes.length > PHOTO_LIMITS.uploadBytes) {
    return invalid();
  }
  const result = await callDataSource(
    {
      method: "PUT",
      path: `/admin/media/${id}/upload`,
      body: { contentType: type, data: bytes.toString("base64") },
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    z.undefined(),
  );
  return result.ok
    ? jsonNoContent(requestId)
    : jsonError(result.error, requestId);
}
