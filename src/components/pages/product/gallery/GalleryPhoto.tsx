import Image from "next/image";

import type { GalleryPhotoProps } from "@/types/components/pages/product";

const IMAGE_SIZES = "(min-width: 768px) 28vw, 100vw";

// One photo as a button that opens the full-screen view. The first one is the page's LCP image.
export function GalleryPhoto({
  image,
  first,
  openLabel,
  onOpen,
}: GalleryPhotoProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onOpen}
      className="relative block w-full cursor-zoom-in focus-visible:-outline-offset-2"
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={IMAGE_SIZES}
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : "auto"}
        className="h-auto w-full bg-image-frame"
      />
      <span className="sr-only">{openLabel}</span>
    </button>
  );
}
