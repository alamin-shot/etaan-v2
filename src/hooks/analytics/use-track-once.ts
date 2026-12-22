"use client";

import { useEffect, useRef } from "react";

import { trackEvent } from "@/services/analytics/track-event";
import type { TrackEventProps } from "@/types/components/features/analytics";

// Sends an event when its part of the page is shown; the same event again (a refresh of the server
// data) is not sent twice. `onceKey`: at most once in this browser tab, reloads included.
export function useTrackOnce({ event, onceKey }: TrackEventProps) {
  const sent = useRef("");
  const content = JSON.stringify(event);
  useEffect(() => {
    if (sent.current === content) return;
    sent.current = content;
    if (onceKey) {
      if (sessionStorage.getItem(onceKey)) return;
      sessionStorage.setItem(onceKey, "1");
    }
    trackEvent(event);
  }, [content, event, onceKey]);
  // Hidden or left: coming back counts as a new view.
  useEffect(
    () => () => {
      sent.current = "";
    },
    [],
  );
}
