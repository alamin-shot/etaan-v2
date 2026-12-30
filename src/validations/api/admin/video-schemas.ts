import { z } from "zod";

import {
  VIDEO_LIMITS,
  VIDEO_PROBLEMS,
  VIDEO_STATUSES,
  VIDEO_TYPES,
} from "@/constants/admin/video";
import { videoCutSchema } from "@/validations/api/content/banner-video-schema";

export const videoIdSchema = z.string().regex(/^vid_[a-z0-9]{10,40}$/);

// POST /admin/videos: the file staff are about to send in pieces (BACKEND-VIDEO §1).
export const videoStartSchema = z.object({
  contentType: z.enum(VIDEO_TYPES),
  bytes: z.int().min(1).max(VIDEO_LIMITS.bytes),
});

export const videoTargetSchema = z.object({
  videoId: videoIdSchema,
  partBytes: z.int().min(1).max(VIDEO_LIMITS.partBytes),
  parts: z.int().min(1),
});

export const videoPartNumberSchema = z.coerce.number().int().min(1).max(10_000);

// The video while the backend makes its two versions, and after.
export const staffVideoSchema = z.object({
  videoId: videoIdSchema,
  status: z.enum(VIDEO_STATUSES),
  problem: z.enum(VIDEO_PROBLEMS).nullable(),
  desktop: videoCutSchema.nullable(),
  mobile: videoCutSchema.nullable(),
});

const alt = z.string().trim().min(1).max(VIDEO_LIMITS.alt);

/** In the staff's home page. */
export const sectionVideoSchema = staffVideoSchema.extend({ alt });
/** What staff save. */
export const sectionVideoWriteSchema = z.object({
  videoId: videoIdSchema,
  alt,
});
