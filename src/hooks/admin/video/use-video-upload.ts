"use client";

import { useEffect, useRef, useState } from "react";

import { checkVideoFile } from "@/lib/media/check-video-file";
import type { StaffVideo } from "@/types/api/admin/video";
import type { VideoUpload, VideoUploadState } from "@/types/hooks/admin-video";

// Loaded with the first video: opening the editor stays light.
const sender = () => import("@/lib/media/send-video");

// One picked video on its way to the backend; leaving the page stops it.
export function useVideoUpload(
  onSent: (video: StaffVideo) => void,
): VideoUploadState {
  const [upload, setUpload] = useState<VideoUpload | null>(null);
  const running = useRef<AbortController | null>(null);
  useEffect(() => () => running.current?.abort(), []);

  async function send(file: File) {
    const { name } = file;
    const start = checkVideoFile(file);
    if (typeof start === "string")
      return setUpload({ name, percent: 0, error: start });
    const job = new AbortController();
    running.current = job;
    setUpload({ name, percent: 0, error: null });
    const video = await (
      await sender()
    ).sendVideo(
      file,
      start,
      (percent) =>
        job.signal.aborted || setUpload({ name, percent, error: null }),
      job.signal,
    );
    if (job.signal.aborted) return;
    if (typeof video === "string")
      return setUpload({ name, percent: 0, error: video });
    setUpload(null);
    onSent(video);
  }

  return {
    upload,
    pick: ([file]) => {
      if (file) void send(file);
    },
    stop: () => {
      running.current?.abort();
      setUpload(null);
    },
  };
}
