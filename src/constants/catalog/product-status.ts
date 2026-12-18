// Product life cycle (A2, D-257): only "active" products show on the shop; a draft that was never
// published may be deleted, everything else is archived instead.
export const PRODUCT_STATUSES = ["draft", "active", "archived"] as const;

// Mock catalogue overlay keys in the mock store (A2 batch 1): admin edits are saved here and
// merged over the seed data, so the mock shop shows them.
export const CATALOG_STORE_KEYS = {
  products: "catalog/products",
  categories: "catalog/categories",
  stock: "catalog/stock",
} as const;
