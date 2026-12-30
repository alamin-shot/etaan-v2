import { VIDEO_LIMITS } from "@/constants/admin/video";
import type { VideoStart } from "@/types/api/admin/video";

// What kind of video a picked file is, or why it can't be used. The ending helps where the computer
// doesn't know the type; the backend checks the content itself.
export function checkVideoFile(
  file: Pick<File, "name" | "size" | "type">,
): VideoStart | "badType" | "tooBig" {
  const name = file.name.toLowerCase();
  const contentType =
    file.type === "video/quicktime" || (!file.type && name.endsWith(".mov"))
      ? "video/quicktime"
      : file.type === "video/mp4" || (!file.type && name.endsWith(".mp4"))
        ? "video/mp4"
        : null;
  if (!contentType || file.size === 0) return "badType";
  if (file.size > VIDEO_LIMITS.bytes) return "tooBig";
  return { contentType, bytes: file.size };
}
