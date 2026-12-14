"use client";

import dynamic from "next/dynamic";

import { GalleryPhoto } from "./GalleryPhoto";
import { Carousel } from "@/components/ui/carousel";
import { useOpenLightbox } from "@/hooks/common/use-open-lightbox";
import { slideLabel } from "@/lib/text/slide-label";
import type { ProductGalleryViewProps } from "@/types/components/pages/product";

const Lightbox = dynamic(
  () => import("@/components/ui/lightbox").then((module) => module.Lightbox),
  { ssr: false },
);

// Only the chosen colour's photos (D-217); each opens the full-screen view (D-221), whose code and
// large images load on first open. The key resets the swipe position when the colour changes.
export function ProductGalleryView({
  colours,
  colour,
  label,
  labels,
  locale,
}: ProductGalleryViewProps) {
  const lightbox = useOpenLightbox();
  const shown = colours.find((item) => item.code === colour) ?? colours[0];
  if (!shown) return null;
  const slide = slideLabel(labels.slide, locale);
  return (
    <div>
      <Carousel
        key={shown.code}
        label={label}
        variant="gallery-grid"
        items={shown.images.map((image, index) => ({
          id: image.src,
          content: (
            <GalleryPhoto
              image={image}
              first={index === 0}
              openLabel={labels.fullScreen}
              onOpen={(event) => lightbox.openAt(index, event)}
            />
          ),
        }))}
        labels={{ previous: labels.previous, next: labels.next, slide }}
      />
      {lightbox.session > 0 ? (
        <Lightbox
          key={lightbox.session}
          open={lightbox.open}
          onClose={lightbox.onClose}
          label={label}
          images={shown.images}
          start={lightbox.start}
          labels={{ ...labels, slide }}
        />
      ) : null}
    </div>
  );
}
