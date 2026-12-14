"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { CarouselOptions } from "@/types/components/ui/carousel";

// Tracks which slide is in view from the scroll position (visual state, §10.5) and scrolls to a slide.
export function useCarousel({ count, loop, onIndexChange }: CarouselOptions) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const first = track.firstElementChild;
        const width =
          first instanceof HTMLElement ? first.offsetWidth : track.clientWidth;
        const next = Math.round(Math.abs(track.scrollLeft) / (width || 1));
        setIndex(Math.min(Math.max(next, 0), count - 1));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
    };
  }, [count]);

  useEffect(() => {
    onIndexChange?.(index);
  }, [index, onIndexChange]);

  const goTo = useCallback((target: number) => {
    const slide = trackRef.current?.children[target];
    if (slide instanceof HTMLElement)
      slide.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
  }, []);

  const last = count - 1;
  return {
    trackRef,
    index,
    canPrevious: loop || index > 0,
    canNext: loop || index < last,
    previous: () => goTo(index > 0 ? index - 1 : last),
    next: () => goTo(index < last ? index + 1 : 0),
  };
}
