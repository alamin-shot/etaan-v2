import { PHOTO_INPUT_TYPES, PHOTO_LIMITS } from "@/constants/admin/media";
import type { PhotoError } from "@/types/media/photo-upload";

const allowed: readonly string[] = PHOTO_INPUT_TYPES;

// Checks a picked file before any work is done on it (D-264): JPEG, PNG or WebP, up to 20 MB.
export function checkPhotoFile(file: File): PhotoError | null {
  if (!allowed.includes(file.type)) return "badType";
  if (file.size > PHOTO_LIMITS.inputBytes) return "tooBig";
  return null;
}
