import { sendAgain } from "@/lib/media/send-again";
import {
  finishVideo,
  sendVideoPart,
  startVideo,
} from "@/services/admin/videos";
import type {
  StaffVideo,
  VideoSendError,
  VideoStart,
} from "@/types/api/admin/video";
import type { UploadProgress } from "@/types/media/photo-upload";

// Sends a video piece by piece (BACKEND-VIDEO §1). What got lost is sent again, so a short break in
// the connection, or a renewed staff session, doesn't start the file over.
export async function sendVideo(
  file: File,
  start: VideoStart,
  onProgress: UploadProgress,
  signal: AbortSignal,
): Promise<StaffVideo | VideoSendError> {
  const key = crypto.randomUUID();
  const target = await sendAgain(() => startVideo(start, key), signal);
  if (!target?.ok) {
    // A lost connection has the same code; that one is staff's to check.
    const refused =
      target?.error.code === "UNAVAILABLE" && !target.error.isNetwork;
    return refused ? "unavailable" : "uploadFailed";
  }
  const { videoId, partBytes, parts } = target.data;

  for (let part = 1; part <= parts; part++) {
    const piece = file.slice((part - 1) * partBytes, part * partBytes);
    const sent = await sendAgain(
      () => sendVideoPart(videoId, part, piece, signal),
      signal,
    );
    if (!sent?.ok) return "uploadFailed";
    onProgress(Math.round((part / parts) * 100));
  }
  const video = await sendAgain(() => finishVideo(videoId), signal);
  return video?.ok ? video.data : "uploadFailed";
}
