"use client";

import { useEffect, useRef } from "react";

// Keeps --panel-h on the container equal to its visible child's height, so a CSS transition can
// animate between panels of different heights. Before it runs (server HTML) the height is auto.
export function useAutoHeight(key: string | number) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const child = container?.querySelector<HTMLElement>(
      ":scope > [data-active]",
    );
    if (!container || !child || typeof ResizeObserver === "undefined") return;
    const update = () =>
      container.style.setProperty("--panel-h", `${child.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(child);
    return () => observer.disconnect();
  }, [key]);

  return containerRef;
}
