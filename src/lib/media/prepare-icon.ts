import { ICON_SIDE, ICON_UPLOAD_TYPE } from "@/constants/admin/media";
import type { PreparedResult } from "@/types/media/photo-upload";

// The tab icon: a 512 px square PNG, the picture whole and centred, the rest transparent.
export async function prepareIcon(file: File): Promise<PreparedResult> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    return { ok: false, error: "unreadable" };
  }
  const scale = ICON_SIDE / Math.max(bitmap.width, bitmap.height);
  const [width, height] = [bitmap.width * scale, bitmap.height * scale];
  const canvas = document.createElement("canvas");
  canvas.width = ICON_SIDE;
  canvas.height = ICON_SIDE;
  const context = canvas.getContext("2d");
  if (!context) return { ok: false, error: "unreadable" };
  const [left, top] = [(ICON_SIDE - width) / 2, (ICON_SIDE - height) / 2];
  context.drawImage(bitmap, left, top, width, height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, ICON_UPLOAD_TYPE),
  );
  if (!blob) return { ok: false, error: "unreadable" };
  const side = { width: ICON_SIDE, height: ICON_SIDE };
  return { ok: true, photo: { blob, type: ICON_UPLOAD_TYPE, ...side } };
}
