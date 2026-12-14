import type { ReactNode } from "react";

import type { CAROUSEL_VARIANTS } from "@/constants/ui/variants";

export type CarouselVariant = (typeof CAROUSEL_VARIANTS)[number];

export type CarouselItem = { id: string; content: ReactNode };

export type CarouselProps = {
  /** Name of the carousel, e.g. "Product images". */
  label: string;
  items: readonly CarouselItem[];
  variant?: CarouselVariant;
  loop?: boolean;
  onIndexChange?: (index: number) => void;
  /** Translated words for the buttons and the gallery counter. */
  labels: {
    previous: string;
    next: string;
    slide: (n: number, total: number) => string;
  };
  className?: string;
};

export type CarouselOptions = {
  count: number;
  loop: boolean;
  onIndexChange?: (index: number) => void;
};
