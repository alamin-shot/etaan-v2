// Admin products list (A2 batch 3, plan 17 §1).
export const PRODUCT_STOCK_FILTERS = ["in_stock", "low", "out"] as const;
// The stock page (plan 24 C): what needs work first.
export const STOCK_TABS = ["out", "low", "all"] as const;
export const DEFAULT_STOCK_TAB = "out";
export const PRODUCT_SORTS = [
  "name",
  "-name",
  "price",
  "-price",
  "updated",
  "-updated",
] as const;
export const DEFAULT_PRODUCT_SORT = "-updated";
export const PRODUCT_BULK_ACTIONS = [
  "publish",
  "archive",
  "setCategory",
] as const;
export const MAX_BULK_IDS = 100;
// CSV export stops here; a bigger catalogue exports per filter (plan 17 §3).
export const MAX_EXPORT_ROWS = 5000;

// Product editor (D-262): field limits shared by the form and the API checks.
export const PRODUCT_LIMITS = {
  name: 120,
  description: 2000,
  colours: 6,
  // Details and care: lines of text (plan 24 G).
  details: 10,
  detail: 120,
  heightMin: 80,
  heightMax: 220,
} as const;

// Stock per SKU (L2, D-267): whole numbers; the shop shows "Only {n} left" at or below the
// product's threshold. Seed products and new products start at the default threshold.
export const STOCK_LIMITS = {
  max: 9999,
  thresholdMax: 99,
  thresholdDefault: 5,
  changesMax: 400,
} as const;

// Largest product save body: up to 48 photos with alt text + a 2,000-character description.
export const PRODUCT_BODY_BYTES = 32_768;

export const EDITOR_TABS = ["basics", "variants", "photos", "history"] as const;
export const DEFAULT_EDITOR_TAB = "basics";
export const EDITOR_SECTIONS_ID = "editor-sections";

// Which tab holds each editor field: a failed check opens the first tab with an error.
export const EDITOR_FIELD_TABS = {
  variants: [
    "colours",
    "sizes",
    "price",
    "compareAtPrice",
    "lowStockThreshold",
    "stock",
  ],
  photos: ["photos"],
} as const;
