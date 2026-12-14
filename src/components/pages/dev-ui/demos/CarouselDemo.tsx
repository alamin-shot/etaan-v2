"use client";

import { previewLabels } from "@/components/pages/dev-ui/preview-labels";
import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { Carousel } from "@/components/ui/carousel";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

// Placeholder boxes stand in for photos (no real images in the preview).
export function CarouselDemo({ more, locale }: PreviewMoreProps) {
  const labels = previewLabels(more, locale);
  const items = Array.from({ length: 6 }, (_, i) => ({
    id: `s${i}`,
    content: (
      <div className="flex aspect-3/4 items-center justify-center bg-image-frame text-fg-muted">
        {labels.image(i + 1)}
      </div>
    ),
  }));
  const carouselLabels = {
    previous: more.previous,
    next: more.next,
    slide: labels.slide,
  };
  return (
    <>
      <PreviewRow label='variant="rail"'>
        <Carousel
          label={more.gallery}
          items={items}
          labels={carouselLabels}
          className="w-full"
        />
      </PreviewRow>
      <PreviewRow label='variant="gallery" loop'>
        <Carousel
          label={more.gallery}
          items={items}
          labels={carouselLabels}
          variant="gallery"
          loop
          className="w-full max-w-sm"
        />
      </PreviewRow>
    </>
  );
}
