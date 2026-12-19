import { adminRequest } from "@/lib/admin/http/admin-request";
import { uploadHttp } from "@/lib/http/upload-http";
import {
  mediaSchema,
  uploadTargetSchema,
} from "@/validations/api/admin/media-schemas";
import type { UploadRequest, UploadTarget } from "@/types/api/admin/media";
import type { UploadProgress } from "@/types/media/photo-upload";

// Product photo uploads (L1, D-168, D-264): ask for a target, send the bytes, confirm.
export const requestUpload = (body: UploadRequest) =>
  adminRequest(
    { method: "POST", url: "/media/upload-url", data: body },
    uploadTargetSchema,
  );

export const confirmUpload = (mediaId: string) =>
  adminRequest(
    { method: "POST", url: `/media/${mediaId}/confirm` },
    mediaSchema,
  );

// The bytes go straight to the target, with progress; true when stored.
export async function sendPhoto(
  target: UploadTarget,
  blob: Blob,
  onProgress: UploadProgress,
): Promise<boolean> {
  try {
    await uploadHttp.request({
      method: target.upload.method,
      url: target.upload.url,
      data: blob,
      headers: target.upload.headers,
      onUploadProgress: (event) =>
        onProgress(
          event.total ? Math.round((event.loaded / event.total) * 100) : 0,
        ),
    });
    return true;
  } catch {
    return false;
  }
}
