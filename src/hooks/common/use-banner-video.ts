"use client";

import { useBackgroundVideo } from "./use-background-video";
import { useMediaQuery } from "./use-media-query";
import { usePageLoaded } from "./use-page-loaded";
import { savesData } from "@/lib/dom/saves-data";

// A banner's video: which version fits the screen, or none (page still loading, reduced motion, data
// saver), plus its playback.
export function useBannerVideo() {
  const loaded = usePageLoaded();
  const wide = useMediaQuery("(min-width: 768px)");
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");
  const video = useBackgroundVideo();
  const screen = wide ? ("desktop" as const) : ("mobile" as const);
  return { ...video, screen: loaded && !still && !savesData() ? screen : null };
}
