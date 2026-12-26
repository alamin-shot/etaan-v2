import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { UPLOAD_TIMEOUT_MS, uploadHttp } from "@/lib/http/upload-http";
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

// The bytes go to our server, or straight to the storage address when the backend hands one out
// (MEDIA_UPLOAD_ORIGIN); true when stored. Only the direct way can report progress on the way.
export async function sendPhoto(
  target: UploadTarget,
  blob: Blob,
  onProgress: UploadProgress,
): Promise<boolean> {
  if (!/^https?:/.test(target.upload.url)) {
    const stored = await adminRequest(
      {
        method: "PUT",
        url: `/media/${target.mediaId}/upload`,
        data: blob,
        timeout: UPLOAD_TIMEOUT_MS,
      },
      z.undefined(),
    );
    if (stored.ok) onProgress(100);
    return stored.ok;
  }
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

export const deleteMedia = (mediaId: string) =>
  adminRequest({ method: "DELETE", url: `/media/${mediaId}` }, z.undefined());
