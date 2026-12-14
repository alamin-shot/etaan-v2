"use client";

import { useState } from "react";

import type { SlideDirection } from "@/types/components/ui/tabs";

// Which way the content should slide: "next" when the index grows, "prev" when it shrinks;
// undefined until the first change, so nothing moves on page load.
// Uses React's "store the previous value in state" pattern (no refs during render).
export function useSlideDirection(index: number): SlideDirection | undefined {
  const [previous, setPrevious] = useState(index);
  const [direction, setDirection] = useState<SlideDirection>();
  if (index !== previous) {
    setPrevious(index);
    setDirection(index > previous ? "next" : "prev");
  }
  return direction;
}
