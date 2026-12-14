import type { ReactNode } from "react";

import type { HomeSection } from "@/types/api/content";
import type { ProductCardLabels } from "@/types/components/shared/product-card";
import type { Locale } from "@/types/i18n/locale";

type SectionOf<T extends HomeSection["type"]> = Extract<
  HomeSection,
  { type: T }
>;

export type HeroBannerSection = SectionOf<"heroBanner">;
export type TileGridSection = SectionOf<"tileGrid">;
export type TabbedRailSection = SectionOf<"tabbedRail">;
export type ProductRailSection = SectionOf<"productRail">;
export type PromoBannerSection = SectionOf<"promoBanner">;
export type RailQuery = ProductRailSection["query"];

// What every content section receives besides its own data.
export type SectionContext = {
  locale: Locale;
  cardLabels: ProductCardLabels;
  carouselLabels: { previous: string; next: string; slide: string };
  viewAllLabel: string;
};

export type ContentSectionsProps = {
  sections: readonly HomeSection[];
  locale: Locale;
  /** The home page's hero title is its h1; on audience landings the category name is (D-135). */
  heroHeading: "h1" | "h2";
  /** Extra content right after the first section (home: the flash sale strip). */
  afterFirst?: ReactNode;
};

export type HeroBannerProps = {
  section: HeroBannerSection | PromoBannerSection;
  locale: Locale;
  /** Only the first section is the LCP candidate. */
  priority: boolean;
  heading?: "h1" | "h2";
};

export type BannerImagesProps = Pick<HeroBannerProps, "section" | "priority">;

export type TileGridProps = { section: TileGridSection; locale: Locale };

export type TabbedRailProps = { section: TabbedRailSection } & SectionContext;

export type ProductRailSectionProps = {
  section: ProductRailSection;
} & SectionContext;

export type RailTabsProps = {
  label: string;
  items: { id: string; label: string; content: ReactNode }[];
};
