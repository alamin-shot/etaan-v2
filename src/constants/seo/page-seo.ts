import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";

// Pages whose search title and description staff can set (L4, D-278). "home" is the home page.
export const SEO_PAGE_IDS = [
  "home",
  ...CONTENT_PAGE_SLUGS,
  "size-guide",
] as const;

export const SEO_PAGE_TYPES = ["home", "page"] as const;

// The same limits as products and categories (D-262, D-268).
export const PAGE_SEO_LIMITS = { title: 60, description: 160 } as const;
