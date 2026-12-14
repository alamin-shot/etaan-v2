"use client";

import { useEffect, useRef } from "react";

import { placeTabIndicator } from "@/lib/dom/place-tab-indicator";

// Positions the sliding tab underline when the value changes and when the row resizes (fonts, viewport).
export function useTabIndicator(value: string) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const indicator = ref.current;
    if (!indicator) return;
    placeTabIndicator(indicator);
  }, [value]);

  useEffect(() => {
    const indicator = ref.current;
    const list = indicator?.parentElement;
    if (!indicator || !list || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => placeTabIndicator(indicator));
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return ref;
}
