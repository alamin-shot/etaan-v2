"use client";

import { useEffect, useState } from "react";

import { pageLoaded } from "@/lib/dom/page-loaded";
import { loadServerTime } from "@/lib/flash-sale/load-server-time";

const TICK_MS = 1_000;

// Milliseconds until `endsAt` by the SERVER's clock (D-034), or null until that is known. The
// visitor's own clock is never used: the server time is read once, then counted on with
// performance.now(), and read again when the tab returns (timers pause in the background).
export function useCountdown(endsAt: string) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const end = Date.parse(endsAt);
    let offset: number | null = null;
    const tick = () => {
      if (offset !== null)
        setLeft(Math.max(0, end - offset - performance.now()));
    };
    const sync = async () => {
      // After the page has loaded: the HTTP code must not compete with the hero image.
      await pageLoaded();
      if (controller.signal.aborted) return;
      const service = await loadServerTime().catch(() => null);
      const result = await service?.fetchServerTime(controller.signal);
      if (!result?.ok || controller.signal.aborted) return;
      offset = Date.parse(result.data.now) - performance.now();
      tick();
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") void sync();
    };
    void sync();
    const timer = setInterval(tick, TICK_MS);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      controller.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [endsAt]);

  return left;
}
