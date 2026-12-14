"use client";

import { useEffect, useState } from "react";

import type { HideOnScroll } from "@/types/hooks/navigation";

// Ignore tiny scroll jitter, and never hide near the top of the page.
const MIN_DELTA_PX = 6;
const TOP_ZONE_PX = 160;

// Header hide-on-scroll-down / show-on-scroll-up (teach-back §17.2). Purely visual state (§10.5);
// the header moves with a transform only, so nothing else shifts (no CLS).
export function useHideOnScroll(paused: boolean): HideOnScroll {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (Math.abs(y - last) < MIN_DELTA_PX) return;
      setHidden(y > last && y > TOP_ZONE_PX);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return { hidden: hidden && !paused, reveal: () => setHidden(false) };
}
