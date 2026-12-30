"use client";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useBannerVideo } from "@/hooks/common/use-banner-video";
import type { BannerVideoProps } from "@/types/components/shared/content-sections";

// Fades in over a banner's photo once the page has loaded (D-343, D-344), so the photo stays the LCP
// image. Decorative and silent; clicks go through to the banner's link. The pause button is required
// for motion that starts by itself (A-3).
export function BannerVideo({ video, labels }: BannerVideoProps) {
  const { screen, shown, playing, toggle, videoProps } = useBannerVideo();
  if (!screen) return null;
  const { sources } = video[screen];
  return (
    <>
      <video
        key={sources[0]?.src}
        {...videoProps}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        data-shown={shown || undefined}
        className="pointer-events-none absolute inset-0 size-full object-cover object-[50%_15%] opacity-0 transition-opacity duration-700 data-shown:opacity-100"
      >
        {sources.map((source) => (
          <source key={source.src} {...source} />
        ))}
      </video>
      {shown ? (
        <IconButton
          label={playing ? labels.pause : labels.play}
          icon={<Icon name={playing ? "pause" : "play"} />}
          onClick={toggle}
          className="absolute right-4 bottom-10 z-1 border border-on-image text-on-image hover:bg-on-image hover:text-image-scrim focus-visible:outline-on-image md:right-6 xl:right-10"
        />
      ) : null}
    </>
  );
}
