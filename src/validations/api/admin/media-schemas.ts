import { z } from "zod";

import { PHOTO_LIMITS, PHOTO_UPLOAD_TYPE } from "@/constants/admin/media";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";

const side = z.int().min(1).max(PHOTO_LIMITS.side);

export const mediaIdSchema = z.string().regex(/^med_[a-z0-9]{10,40}$/);

// POST /admin/media/upload-url: the shrunk photo the browser is about to send (D-168, D-264).
export const uploadRequestSchema = z.object({
  contentType: z.literal(PHOTO_UPLOAD_TYPE),
  bytes: z.int().min(1).max(PHOTO_LIMITS.uploadBytes),
  width: side,
  height: side,
});

// Where to send the bytes: a short-lived target (storage host in production, our BFF in mocks).
export const uploadTargetSchema = z.object({
  mediaId: mediaIdSchema,
  upload: z.object({
    url: z.string().min(1),
    method: z.literal("PUT"),
    headers: z.record(z.string(), z.string()),
  }),
  expiresAt: isoDateTimeSchema,
});

// POST /admin/media/{id}/confirm: the stored photo, checked by the server.
export const mediaSchema = z.object({
  mediaId: mediaIdSchema,
  url: z.string().min(1),
  width: side,
  height: side,
});

// Mock only: the bytes of one photo as JSON (the mock store keeps JSON values).
export const mediaFileSchema = z.object({
  contentType: z.literal(PHOTO_UPLOAD_TYPE),
  data: z.base64(),
});
