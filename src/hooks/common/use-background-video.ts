"use client";

import { useCallback, useRef, useState } from "react";

import type { BackgroundVideo } from "@/types/hooks/background-video";

// Plays a silent video only while it is on screen, until the visitor pauses it. `shown` turns true with
// the first picture; a browser that refuses to play (e.g. low power mode) never gets there.
export function useBackgroundVideo(): BackgroundVideo {
  const video = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [shown, setShown] = useState(false);
  const [playing, setPlaying] = useState(false);

  const ref = useCallback((element: HTMLVideoElement) => {
    video.current = element;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) element.pause();
      else if (!pausedByVisitor.current) element.play().catch(() => {});
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      video.current = null;
    };
  }, []);

  const toggle = () => {
    pausedByVisitor.current = playing;
    if (playing) video.current?.pause();
    else video.current?.play().catch(() => {});
  };

  return {
    shown,
    playing,
    toggle,
    videoProps: {
      ref,
      onPlaying: () => {
        setShown(true);
        setPlaying(true);
      },
      onPause: () => setPlaying(false),
    },
  };
}
