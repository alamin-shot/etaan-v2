"use client";

import { useController } from "react-hook-form";

import { useVideoStatus } from "@/hooks/admin/video/use-video-status";
import { useVideoUpload } from "@/hooks/admin/video/use-video-upload";
import type { SectionVideo } from "@/types/api/admin/video";
import type { VideoFieldState } from "@/types/hooks/admin-video";

const isVideo = (value: unknown): value is SectionVideo =>
  typeof value === "object" && value !== null && "videoId" in value;

// The video of a banner in the surrounding <Form>: upload one, see how far it is, or remove it.
export function useVideoField(name: string): VideoFieldState {
  const { field } = useController({ name });
  const saved = isVideo(field.value) ? field.value : null;
  const upload = useVideoUpload((video) =>
    field.onChange({ ...video, alt: "" }),
  );
  return {
    ...upload,
    video: useVideoStatus(saved),
    remove: () => field.onChange(null),
  };
}
