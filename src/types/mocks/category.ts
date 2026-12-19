import type { CATEGORY_KINDS } from "@/constants/catalog/product-flags";

// A catalogue category as the mock stores it (D-213, L3).
export type MockCategory = {
  id: string; // "men/shirts"; also the path joined by "/"
  kind: (typeof CATEGORY_KINDS)[number];
  name: string;
  description: string;
  parentId?: string;
  rule?: "new" | "best_sellers" | "sale"; // collections are rules (D-213)
  // Admin edits (L3, D-268): SEO text, left out of the menu, size set of a leaf, paths it had
  // (308 to the current one), and the stale-edit version.
  seoTitle?: string;
  seoDescription?: string;
  hidden?: boolean;
  sizeSet?: string;
  formerIds?: string[];
  version?: number;
};
