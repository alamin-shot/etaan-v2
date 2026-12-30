import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { VIDEO_LIMITS, VIDEO_PART_TYPE } from "@/constants/admin/video";
import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { staffCatalogWrite } from "@/lib/api-handlers/admin/staff-catalog-write";
import {
  jsonError,
  jsonErrorOf,
  jsonNoContent,
} from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  videoIdSchema,
  videoPartNumberSchema,
} from "@/validations/api/admin/video-schemas";

// PUT /videos/{id}/parts/{n}: one piece of a video (raw bytes), sent on like a photo.
export async function staffVideoPart(
  request: NextRequest,
  id: string,
  part: string,
) {
  const requestId = requestIdOf(request.headers);
  if (
    !isModuleOn("bannerVideo") ||
    !videoIdSchema.safeParse(id).success ||
    !videoPartNumberSchema.safeParse(part).success
  )
    return jsonErrorOf(404, "NOT_FOUND", "Not found.", requestId);
  const auth = await staffCatalogWrite(
    request,
    requestId,
    "content.edit",
    RATE_LIMITS.adminVideoUpload,
  );
  if (!auth.ok) return auth.response;
  const bytes = Buffer.from(await request.arrayBuffer());
  if (bytes.length === 0 || bytes.length > VIDEO_LIMITS.partBytes)
    return jsonErrorOf(
      422,
      "VALIDATION_FAILED",
      "Not a piece of a video.",
      requestId,
    );
  const result = await callDataSource(
    {
      method: "PUT",
      path: `/admin/videos/${id}/parts/${Number(part)}`,
      body: { contentType: VIDEO_PART_TYPE, data: bytes.toString("base64") },
      headers: staffHeaders(request, requestId, auth.accessToken),
    },
    z.undefined(),
  );
  return result.ok
    ? jsonNoContent(requestId)
    : jsonError(result.error, requestId);
}
