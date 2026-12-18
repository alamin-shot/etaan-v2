// Admin products list (A2 batch 3, plan 17 §1).
export const PRODUCT_STOCK_FILTERS = ["in_stock", "low", "out"] as const;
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
