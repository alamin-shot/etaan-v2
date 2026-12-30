import { z } from "zod";

import { VIDEO_PART_TYPE } from "@/constants/admin/video";
import { adminRequest } from "@/lib/admin/http/admin-request";
import { UPLOAD_TIMEOUT_MS } from "@/lib/http/upload-http";
import {
  staffVideoSchema,
  videoTargetSchema,
} from "@/validations/api/admin/video-schemas";
import type { VideoStart } from "@/types/api/admin/video";

// A banner's video (BACKEND-VIDEO §1): announce it, send its pieces, finish, then ask how far it is.
export const startVideo = (data: VideoStart, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/videos", data, idempotencyKey },
    videoTargetSchema,
  );

export const sendVideoPart = (
  videoId: string,
  part: number,
  piece: Blob,
  signal: AbortSignal,
) =>
  adminRequest(
    {
      method: "PUT",
      url: `/videos/${videoId}/parts/${part}`,
      data: piece.slice(0, piece.size, VIDEO_PART_TYPE),
      timeout: UPLOAD_TIMEOUT_MS,
      signal,
    },
    z.undefined(),
  );

export const finishVideo = (videoId: string) =>
  adminRequest(
    { method: "POST", url: `/videos/${videoId}/complete` },
    staffVideoSchema,
  );

export const readVideo = (videoId: string) =>
  adminRequest({ method: "GET", url: `/videos/${videoId}` }, staffVideoSchema);
