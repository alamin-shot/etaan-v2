import { HOME_COPY as T } from "@/mocks/data/content/home-copy";
import { bannerImages } from "@/mocks/helpers/banner-image";
import { categoryTile } from "@/mocks/helpers/category-tile";
import type { HomeContent } from "@/types/api/content";
import type { MockCatalog } from "@/types/mocks/catalog";

const TILE_CATEGORIES = [
  "men/shirts",
  "men/panjabi",
  "women/kurtis",
  "women/dresses",
  "juniors/boys",
  "juniors/girls",
];

// GET /content/home sections (D-139).
export function homeContent(catalog: MockCatalog, now: Date): HomeContent {
  const newIn = (audience: "men" | "women" | "juniors") => ({
    label: T[audience],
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
        ...bannerImages("hero-women", T.heroAlt),
        href: "/c/women/new",
        title: T.heroTitle,
        ctaLabel: T.heroCta,
      },
      {
        type: "tileGrid",
        title: T.byCategory,
        tiles: TILE_CATEGORIES.flatMap((id) => categoryTile(catalog, id, now)),
      },
      {
        type: "tabbedRail",
        title: T.newIn,
        tabs: [newIn("men"), newIn("women"), newIn("juniors")],
      },
      {
        type: "promoBanner",
        ...bannerImages("promo-sale", T.saleAlt),
        href: "/c/women/sale",
      },
      {
        type: "productRail",
        title: T.bestSellers,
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
