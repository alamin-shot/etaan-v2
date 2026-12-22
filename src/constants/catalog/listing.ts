// Listing and search view state in the URL (§13, D-136, D-217). The page URL uses comma lists;
// the API gets repeated keys (D-214).
export const LISTING_FACET_KEYS = [
  "productType",
  "colour",
  "size",
  "season",
  "fit",
] as const;

// Grid density (D-169 A-5, reference §17.1): desktop 2 / 4 / 6 columns, mobile 1 / 2 / 4. The middle
// one is the default and never appears in the URL; "compact" shows images only.
export const LISTING_VIEWS = ["large", "default", "compact"] as const;
export const DEFAULT_LISTING_VIEW = "default";

export const CATEGORY_DEFAULT_SORT = "newest";
export const SEARCH_DEFAULT_SORT = "relevance";

// `?page=n` on load renders pages 1..n (exact view), never more than this (D-217).
export const MAX_RESTORED_PAGE = 5;

// A filter value in the URL, like the API's codes: lowercase, but sizes may have capitals.
export const CODE_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,39}$/;
export const MAX_CODES_PER_FACET = 20;
