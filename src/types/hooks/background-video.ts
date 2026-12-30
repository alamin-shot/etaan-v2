import type { ComponentProps } from "react";

export type BackgroundVideo = {
  /** The first picture has played, so the video may cover the photo. */
  shown: boolean;
  playing: boolean;
  toggle: () => void;
  videoProps: Pick<ComponentProps<"video">, "ref" | "onPlaying" | "onPause">;
};
