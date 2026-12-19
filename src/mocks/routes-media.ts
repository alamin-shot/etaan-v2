import {
  confirmUpload,
  getMediaFile,
} from "@/mocks/admin/media/media-handlers";
import {
  createUploadTarget,
  receiveUpload,
} from "@/mocks/admin/media/upload-handlers";
import type { MockRoute } from "@/types/mocks/handler";

// Product photo uploads (L1, D-168, D-264) and the public photo bytes, mocks only.
export const MEDIA_ROUTES: MockRoute[] = [
  {
    method: "POST",
    pattern: "/admin/media/upload-url",
    handler: createUploadTarget,
  },
  { method: "PUT", pattern: "/admin/media/:id/upload", handler: receiveUpload },
  {
    method: "POST",
    pattern: "/admin/media/:id/confirm",
    handler: confirmUpload,
  },
  { method: "GET", pattern: "/media/:id", handler: getMediaFile },
];
