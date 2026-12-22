import type { ReactNode } from "react";

import type { PRODUCT_BADGES } from "@/constants/catalog/product-flags";
import type { ProductCard } from "@/types/api/catalog";
import type { NavPath } from "@/types/api/content";

export type ProductBadge = (typeof PRODUCT_BADGES)[number];

// Translated words a card needs; built once per page (product-card-labels.ts) and passed down.
export type ProductCardLabels = {
  badges: Record<ProductBadge | "sold_out", string>;
  price: { current: string; original: string };
  /** "Quick add {name}" (D-138). */
  quickAdd: string;
};

export type ProductCardProps = {
  product: ProductCard;
  labels: ProductCardLabels;
  /** `sizes` for the image, matching the grid or rail the card sits in. */
  sizes: string;
  /** Only for cards in the first visible row (LCP, §5.2). */
  priority?: boolean;
  /** "Images only" grid density (D-169 A-5): the text stays for screen readers. */
  imageOnly?: boolean;
};

export type ProductCardMediaProps = Pick<
  ProductCardProps,
  "product" | "sizes" | "priority"
>;

export type ProductCardBadgesProps = Pick<
  ProductCardProps,
  "product" | "labels"
>;

export type ProductRailProps = {
  title: string;
  products: readonly ProductCard[];
  labels: ProductCardLabels;
  /** Words for the rail buttons; `slide` is a template with {n} and {total}. */
  carouselLabels: { previous: string; next: string; slide: string };
  /** Site path ("/c/men/new"). */
  viewAll?: { href: NavPath; label: string };
  /** Heading level inside the page (rails on the home page are h2). */
  headingLevel?: 2 | 3;
  /** The heading stays for screen readers only (the section above already shows it). */
  hideTitle?: boolean;
};

export type RailCarouselProps = {
  label: string;
  items: { id: string; content: ReactNode }[];
  labels: { previous: string; next: string; slide: string };
};
