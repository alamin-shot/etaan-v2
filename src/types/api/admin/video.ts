import type { z } from "zod";

import type { VIDEO_UPLOAD_ERRORS } from "@/constants/admin/video";
import type {
  sectionVideoSchema,
  staffVideoSchema,
  videoStartSchema,
  videoTargetSchema,
} from "@/validations/api/admin/video-schemas";

export type VideoStart = z.infer<typeof videoStartSchema>;
export type VideoTarget = z.infer<typeof videoTargetSchema>;
export type StaffVideo = z.infer<typeof staffVideoSchema>;
export type SectionVideo = z.infer<typeof sectionVideoSchema>;
export type VideoUploadError = (typeof VIDEO_UPLOAD_ERRORS)[number];
export type VideoSendError = Extract<
  VideoUploadError,
  "uploadFailed" | "unavailable"
>;
