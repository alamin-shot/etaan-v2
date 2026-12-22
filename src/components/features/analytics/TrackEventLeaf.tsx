"use client";

import { useTrackOnce } from "@/hooks/analytics/use-track-once";
import type { TrackEventProps } from "@/types/components/features/analytics";

export function TrackEventLeaf(props: TrackEventProps) {
  useTrackOnce(props);
  return null;
}
