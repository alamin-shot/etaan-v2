// Card badges, stock states and category kinds used by the catalog contract.
export const PRODUCT_BADGES = [
  "new",
  "sale",
  "flash_sale",
  "best_seller",
] as const;

export const STOCK_STATUSES = ["in_stock", "low", "out"] as const;

// audience = Men/Women/Juniors; group = Topwear/Bottomwear (D-213); category = a menu leaf;
// collection = a listing defined by a rule (new in, best sellers, sale).
export const CATEGORY_KINDS = [
  "audience",
  "group",
  "category",
  "collection",
] as const;

// Home and landing section types (D-139).
export const HOME_SECTION_TYPES = [
  "heroBanner",
  "tileGrid",
  "tabbedRail",
  "productRail",
  "promoBanner",
] as const;
