import { PHOTO_LIMITS, PHOTO_UPLOAD_TYPE } from "@/constants/admin/media";
import type { PreparedResult } from "@/types/media/photo-upload";

const encode = (canvas: HTMLCanvasElement, quality: number) =>
  new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, PHOTO_UPLOAD_TYPE, quality),
  );

// Shrinks a photo in the browser (D-264): long edge at most 2,000 px, WebP. The phone's rotation
// is applied by createImageBitmap. A browser that can't write WebP (Safari) gets a clear error.
export async function preparePhoto(file: File): Promise<PreparedResult> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    return { ok: false, error: "unreadable" };
  }
  const scale = Math.min(
    1,
    PHOTO_LIMITS.side / Math.max(bitmap.width, bitmap.height),
  );
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return { ok: false, error: "unreadable" };
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  let blob = await encode(canvas, PHOTO_LIMITS.quality);
  if (blob && blob.size > PHOTO_LIMITS.uploadBytes) {
    blob = await encode(canvas, PHOTO_LIMITS.retryQuality);
  }
  if (blob?.type !== PHOTO_UPLOAD_TYPE) return { ok: false, error: "noWebp" };
  if (blob.size > PHOTO_LIMITS.uploadBytes)
    return { ok: false, error: "tooBig" };
  return { ok: true, photo: { blob, type: PHOTO_UPLOAD_TYPE, width, height } };
}
