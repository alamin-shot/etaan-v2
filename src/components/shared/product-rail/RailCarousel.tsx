"use client";

import { Carousel } from "@/components/ui/carousel";
import { slideLabel } from "@/lib/text/slide-label";
import type { RailCarouselProps } from "@/types/components/shared/product-card";

// Client edge of a server-rendered rail: turns the "{n} of {total}" text into the function the
// Carousel needs (functions cannot be passed from server to client components).
export function RailCarousel({
  label,
  items,
  labels,
  locale,
}: RailCarouselProps) {
  return (
    <Carousel
      label={label}
      items={items}
      variant="rail"
      labels={{
        previous: labels.previous,
        next: labels.next,
        slide: slideLabel(labels.slide, locale),
      }}
    />
  );
}
