"use client";

import { useEffect, useState } from "react";

import { VIDEO_POLL_MS } from "@/constants/admin/video";
import type { StaffVideo } from "@/types/api/admin/video";

const service = () => import("@/services/admin/videos");

// Asks every few seconds while the backend works on a video. The answer stays out of the form, so
// news about a saved video never counts as an unsaved change.
export function useVideoStatus<T extends StaffVideo>(video: T | null) {
  const [news, setNews] = useState<StaffVideo | null>(null);
  const known = news && news.videoId === video?.videoId ? news : video;
  const waitingFor = known?.status === "processing" ? known.videoId : null;

  useEffect(() => {
    if (!waitingFor) return;
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;
    const ask = async () => {
      const answer = await (await service()).readVideo(waitingFor);
      if (stopped) return;
      if (answer.ok) setNews(answer.data);
      timer = setTimeout(() => void ask(), VIDEO_POLL_MS);
    };
    timer = setTimeout(() => void ask(), VIDEO_POLL_MS);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [waitingFor]);

  return video && known ? { ...video, ...known } : null;
}
