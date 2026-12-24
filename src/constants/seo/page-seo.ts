import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";

// Pages whose search title and description staff can set (L4, D-278). "home" is the home page.
export const SEO_PAGE_IDS = [
  "home",
  ...CONTENT_PAGE_SLUGS,
  "size-guide",
] as const;

export const SEO_PAGE_TYPES = ["home", "page"] as const;

// Filters of the SEO list (D-310): what kind of page, and whether it has its own search title.
export const SEO_ROW_KINDS = ["page", "category"] as const;
export const SEO_TEXT_FILTERS = ["own", "auto"] as const;

// The same limits as categories (D-268).
export const PAGE_SEO_LIMITS = { title: 60, description: 160 } as const;
