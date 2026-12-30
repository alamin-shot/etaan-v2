import Link from "next/link";

import { BannerImages } from "./BannerImages";
import { BannerVideo } from "@/components/shared/content-sections/banner-video";
import { cn } from "@/lib/cn";
import type { HeroBannerProps } from "@/types/components/shared/content-sections";

// Full-width banner (4:5 on phones, 12:5 from md, the generated image sizes), so its box is known
// before the image loads (no CLS). The hero has a title and a call to action; a promo banner is
// one link. Both may have a video over the photo (D-344); with one, the home page's first hero fills
// a phone's first screen (D-343).
export function HeroBanner({
  section,
  priority,
  heading = "h2",
  firstScreen = false,
  fixedVideo,
  videoLabels,
}: HeroBannerProps) {
  const Heading = heading;
  const href = `${section.href}` as const;
  const video = section.video ?? fixedVideo;
  const box =
    "relative isolate block w-full overflow-hidden bg-image-frame md:aspect-12/5";
  const photo = <BannerImages section={section} priority={priority} />;
  const film =
    video && videoLabels ? (
      <BannerVideo video={video} labels={videoLabels} />
    ) : null;
  if (section.type === "promoBanner") {
    return (
      <div className={cn(box, "aspect-4/5")}>
        <Link
          href={href}
          className="absolute inset-0 focus-visible:-outline-offset-4"
        >
          {photo}
        </Link>
        {film}
      </div>
    );
  }
  return (
    <section
      className={cn(box, video && firstScreen ? "first-screen" : "aspect-4/5")}
    >
      {photo}
      {film}
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 bg-linear-to-t from-image-scrim to-transparent px-gutter pt-24 pb-10 text-on-image">
        <Heading className="max-w-xl text-3xl font-bold caps md:text-5xl">
          {section.title}
        </Heading>
        <Link
          href={href}
          className="border border-on-image px-6 py-3 text-sm font-bold caps transition-colors hover:bg-on-image hover:text-image-scrim focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-image"
        >
          {section.ctaLabel}
        </Link>
      </div>
    </section>
  );
}
