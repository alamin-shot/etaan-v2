import Image, { getImageProps } from "next/image";

import type { BannerImagesProps } from "@/types/components/shared/content-sections";

// One photo per screen size: <picture> picks the desktop source from md, the Image is the phone one, so
// only one downloads. That also lets the hero load at once (eager): two separate images, one hidden,
// had to stay lazy, which delayed the LCP photo until after layout (D-222).
export function BannerImages({ section, priority }: BannerImagesProps) {
  const { mobileImage, desktopImage } = section;
  const { props: desktop } = getImageProps({
    src: desktopImage.src,
    alt: "",
    width: desktopImage.width,
    height: desktopImage.height,
    sizes: "100vw",
  });
  return (
    <picture>
      <source
        media="(min-width: 768px)"
        srcSet={desktop.srcSet}
        sizes={desktop.sizes}
      />
      <Image
        src={mobileImage.src}
        alt={mobileImage.alt}
        fill
        sizes="100vw"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="object-cover"
      />
    </picture>
  );
}
