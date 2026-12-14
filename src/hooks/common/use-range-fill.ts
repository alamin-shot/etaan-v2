"use client";

import { useEffect, useRef } from "react";

// Sets --from/--to (percent) on the track so CSS can draw the filled part (same approach as the
// popover position variables, D-201).
export function useRangeFill(
  min: number,
  max: number,
  from: number,
  to: number,
) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    const span = max - min || 1;
    track.style.setProperty("--from", String(((from - min) / span) * 100));
    track.style.setProperty("--to", String(((to - min) / span) * 100));
  }, [min, max, from, to]);

  return ref;
}
