"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import { useDebouncedCallback } from "@/hooks/common/use-debounced-callback";
import { attachPhotoGestures } from "@/lib/dom/photo-gestures";
import { createPhotoZoom } from "@/lib/dom/photo-zoom";
import type { LightboxTrackApi } from "@/types/components/ui/lightbox";
import type { PhotoZoom } from "@/types/dom/zoom";

const SCROLL_END_MS = 120;
const KEY_STEP = 120; // px a zoomed photo moves per Up/Down key

// The swipe track of the full-screen view: which photo is shown (buttons, arrow keys, swipe) and its
// zoom. Call it after useDialogElement: the track has a size only once the dialog is open.
export function useLightboxTrack(
  count: number,
  start: number,
): LightboxTrackApi {
  const trackRef = useRef<HTMLUListElement>(null);
  const zoomRef = useRef<PhotoZoom>(null);
  const [index, setIndex] = useState(start);
  const [zoomed, setZoomed] = useState(false);

  const onScrollEnd = useDebouncedCallback(() => {
    const track = trackRef.current;
    if (track) setIndex(Math.round(track.scrollLeft / track.clientWidth));
  }, SCROLL_END_MS);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: start * track.clientWidth, behavior: "instant" });
    const zoom = createPhotoZoom(track, setZoomed);
    zoomRef.current = zoom;
    const detach = attachPhotoGestures(track, zoom);
    track.addEventListener("scroll", onScrollEnd, { passive: true });
    return () => {
      detach();
      track.removeEventListener("scroll", onScrollEnd);
    };
  }, [start, onScrollEnd]);

  const goTo = (target: number) => {
    const track = trackRef.current;
    if (!track || target < 0 || target >= count) return;
    zoomRef.current?.reset();
    setIndex(target);
    track.scrollTo({ left: target * track.clientWidth });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const zoom = zoomRef.current;
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    const pan = { ArrowUp: KEY_STEP, ArrowDown: -KEY_STEP }[event.key];
    if (step) goTo(index + step);
    else if (pan && zoom && zoomed)
      zoom.moveTo(zoom.get().x, zoom.get().y + pan);
    else return;
    event.preventDefault();
  };

  return {
    trackRef,
    index,
    zoomed,
    toggleZoom: () => zoomRef.current?.toggle(),
    previous: index > 0 ? () => goTo(index - 1) : undefined,
    next: index < count - 1 ? () => goTo(index + 1) : undefined,
    onKeyDown,
  };
}
