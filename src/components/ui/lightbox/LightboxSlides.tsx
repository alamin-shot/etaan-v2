import Image from "next/image";

import type { LightboxSlidesProps } from "@/types/components/ui/lightbox";

// Larger than the screen needs at 1×, so a zoomed photo stays sharp.
const IMAGE_SIZES = "(min-width: 768px) 1000px, 150vw";

// The photos side by side in a native scroll-snap track. Only the opened one loads at once.
export function LightboxSlides({
  trackRef,
  images,
  start,
  index,
  zoomed,
}: LightboxSlidesProps) {
  return (
    <ul
      ref={trackRef}
      // Focusable so keyboard users can reach the scrolling track (same as Carousel).
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      data-zoomed={zoomed || undefined}
      className="lightbox-track scrollbar-none flex size-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden"
    >
      {images.map((image, i) => (
        <li
          key={image.src}
          aria-hidden={i !== index}
          className="flex size-full shrink-0 snap-center snap-always items-center justify-center overflow-hidden"
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={IMAGE_SIZES}
            loading={i === start ? "eager" : "lazy"}
            draggable={false}
            className={`lightbox-photo max-h-full w-auto max-w-full select-none ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          />
        </li>
      ))}
    </ul>
  );
}
