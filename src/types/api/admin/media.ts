import type { z } from "zod";

import type {
  mediaListSchema,
  mediaQuerySchema,
} from "@/validations/api/admin/media-library-schemas";

import type {
  mediaFileSchema,
  mediaSchema,
  uploadRequestSchema,
  uploadTargetSchema,
} from "@/validations/api/admin/media-schemas";

export type UploadRequest = z.infer<typeof uploadRequestSchema>;
export type UploadTarget = z.infer<typeof uploadTargetSchema>;
export type StoredMedia = z.infer<typeof mediaSchema>;
export type MediaFile = z.infer<typeof mediaFileSchema>;

// The photo library (BACKEND-ADMIN §18).
export type MediaQuery = z.output<typeof mediaQuerySchema>;
export type MediaList = z.output<typeof mediaListSchema>;
export type MediaItem = MediaList["items"][number];
