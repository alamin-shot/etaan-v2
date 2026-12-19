import type { z } from "zod";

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
