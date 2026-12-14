import { HOME_COPY as T } from "@/mocks/data/content/home-copy";
import { bannerImages } from "@/mocks/helpers/banner-image";
import { categoryTile } from "@/mocks/helpers/category-tile";
import type { HomeContent } from "@/types/api/content";
import type { Locale } from "@/types/i18n/locale";

const TILE_CATEGORIES = [
  "men/shirts",
  "men/panjabi",
  "women/kurtis",
  "women/dresses",
  "juniors/boys",
  "juniors/girls",
];

// GET /content/home sections (D-139), in one language.
export function homeContent(locale: Locale, now: Date): HomeContent {
  const newIn = (audience: "men" | "women" | "juniors") => ({
    label: T[audience][locale],
    query: {
      category: `${audience}/new`,
      sort: "newest" as const,
      pageSize: 12,
    },
  });
  return {
    sections: [
      {
        type: "heroBanner",
        ...bannerImages("hero-women", T.heroAlt, locale),
        href: "/c/women/new",
        title: T.heroTitle[locale],
        ctaLabel: T.heroCta[locale],
      },
      {
        type: "tileGrid",
        title: T.byCategory[locale],
        tiles: TILE_CATEGORIES.map((id) => categoryTile(id, locale, now)),
      },
      {
        type: "tabbedRail",
        title: T.newIn[locale],
        tabs: [newIn("men"), newIn("women"), newIn("juniors")],
      },
      {
        type: "promoBanner",
        ...bannerImages("promo-sale", T.saleAlt, locale),
        href: "/c/women/sale",
      },
      {
        type: "productRail",
        title: T.bestSellers[locale],
        query: {
          category: "women/best-sellers",
          sort: "best_selling",
          pageSize: 12,
        },
        viewAllHref: "/c/women/best-sellers",
      },
    ],
  };
}
