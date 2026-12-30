import type { ReactNode } from "react";

import type { BannerVideoCuts, HomeSection } from "@/types/api/content";
import type { ProductCardLabels } from "@/types/components/shared/product-card";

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
  cardLabels: ProductCardLabels;
  carouselLabels: { previous: string; next: string; slide: string };
  viewAllLabel: string;
};

export type ContentSectionsProps = {
  sections: readonly HomeSection[];
  /** The home page's hero title is its h1; on audience landings the category name is (D-135). */
  heroHeading: "h1" | "h2";
  /** Extra content right after the first section (home: the flash sale strip). */
  afterFirst?: ReactNode;
  /** Plays in a hero that comes first and has no video of its own. */
  fixedVideo?: BannerVideoCuts;
};

export type HeroBannerProps = {
  section: HeroBannerSection | PromoBannerSection;
  /** Only the first section is the LCP candidate. */
  priority: boolean;
  heading?: "h1" | "h2";
  /** Fills a phone's first screen when it has a video. */
  firstScreen?: boolean;
  fixedVideo?: BannerVideoCuts;
  /** Needed where a banner can have a video. */
  videoLabels?: VideoLabels;
};

export type VideoLabels = { pause: string; play: string };

export type BannerVideoProps = { video: BannerVideoCuts; labels: VideoLabels };

export type BannerImagesProps = Pick<HeroBannerProps, "section" | "priority">;

export type TileGridProps = { section: TileGridSection };

export type TabbedRailProps = { section: TabbedRailSection } & SectionContext;

export type ProductRailSectionProps = {
  section: ProductRailSection;
} & SectionContext;

export type RailTabsProps = {
  label: string;
  items: { id: string; label: string; content: ReactNode }[];
};
