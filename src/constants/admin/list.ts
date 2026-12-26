// Admin lists (plan 17 §1, §7): server pages of 50, two row densities, URL param names.
export const ADMIN_PAGE_SIZE = 50;
// Largest body of a list action: 100 ids of up to 120 characters, with room to spare (D-288).
export const BULK_BODY_BYTES = 16_384;
export const TABLE_DENSITIES = ["comfortable", "compact"] as const;
export const LIST_PARAM = {
  page: "page",
  sort: "sort",
  panel: "panel",
  query: "q",
} as const;
// "-name" = name descending, "name" = ascending (one param, readable in links).
export const SORT_DESC_PREFIX = "-";

// Product status → Badge variant (plan 07 §4: a Badge variant, not a new component look).
export const PRODUCT_STATUS_BADGE = {
  draft: "pill-warning",
  active: "pill-success",
  archived: "pill-neutral",
} as const;
