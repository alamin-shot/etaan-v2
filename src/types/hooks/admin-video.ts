import type { SectionVideo, VideoUploadError } from "@/types/api/admin/video";

export type VideoUpload = {
  name: string;
  percent: number;
  error: VideoUploadError | null;
};

export type VideoUploadState = {
  upload: VideoUpload | null;
  pick: (files: File[]) => void;
  /** Stops an upload, or puts its error away. */
  stop: () => void;
};

export type VideoFieldState = VideoUploadState & {
  /** With the newest news about its processing. */
  video: SectionVideo | null;
  remove: () => void;
};
