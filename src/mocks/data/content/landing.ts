import { HOME_COPY as T } from "@/mocks/data/content/home-copy";
import { bannerImages } from "@/mocks/helpers/banner-image";
import type { AudienceId, HomeSection } from "@/types/api/content";
import type { Locale } from "@/types/i18n/locale";

const HERO_ALT = {
  men: T.menHeroAlt,
  women: T.heroAlt,
  juniors: T.juniorsHeroAlt,
};

// Audience landing sections on /c/<audience> (D-135): a hero and the audience's best sellers.
export function landingSections(
  audience: AudienceId,
  locale: Locale,
): HomeSection[] {
  return [
    {
      type: "heroBanner",
      ...bannerImages(`hero-${audience}`, HERO_ALT[audience], locale),
      href: `/c/${audience}/new`,
      title: T.heroTitle[locale],
      ctaLabel: T.heroCta[locale],
    },
    {
      type: "productRail",
      title: T.bestSellers[locale],
      query: {
        category: `${audience}/best-sellers`,
        sort: "best_selling",
        pageSize: 12,
      },
      viewAllHref: `/c/${audience}/best-sellers`,
    },
  ];
}
