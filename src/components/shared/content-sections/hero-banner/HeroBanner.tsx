import Link from "next/link";

import { BannerImages } from "./BannerImages";
import type { HeroBannerProps } from "@/types/components/shared/content-sections";

// Full-width banner (4:5 on phones, 12:5 from md, the generated image sizes), so its box is known
// before the image loads (no CLS). The hero has a title and a call to action; a promo banner is
// the image alone, one link. A single still image: no motion, so no pause control is needed (A-3).
export function HeroBanner({
  section,
  locale,
  priority,
  heading = "h2",
}: HeroBannerProps) {
  const Heading = heading;
  const href = `/${locale}${section.href}` as const;
  const box =
    "relative block aspect-4/5 w-full overflow-hidden bg-image-frame md:aspect-12/5";
  if (section.type === "promoBanner") {
    return (
      <Link href={href} className={box}>
        <BannerImages section={section} priority={priority} />
      </Link>
    );
  }
  return (
    <section className={box}>
      <BannerImages section={section} priority={priority} />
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
