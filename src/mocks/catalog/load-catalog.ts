import { CATALOG_STORE_KEYS as KEYS } from "@/constants/catalog/product-status";
import {
  mockCategoryListSchema,
  mockProductListSchema,
  mockStockOverlaySchema,
} from "@/mocks/catalog/catalog-schemas";
import { CATEGORY_SIZE_SETS } from "@/mocks/admin/products/size-set";
import { MOCK_CATEGORIES } from "@/mocks/data/catalog/categories";
import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";
import { bestSellerIds, newIds } from "@/mocks/helpers/collection-sets";
import { skuId, stockKey } from "@/mocks/helpers/sku-id";
import type {
  MockCatalog,
  MockCategory,
  MockProduct,
  MockStockOverlay,
} from "@/types/mocks/catalog";
import type { MockStore } from "@/types/mocks/store";

// Seed leaves get their size set from the product groups (L3: then it moves with a slug change).
const withSizeSet = (category: MockCategory): MockCategory => {
  const sizeSet = category.sizeSet ?? CATEGORY_SIZE_SETS[category.id];
  return sizeSet ? { ...category, sizeSet } : category;
};

// Stock the admin saved (by SKU id) → each product's own stock map.
function withStock(product: MockProduct, overlay: MockStockOverlay) {
  const stock: Record<string, number> = {};
  for (const colour of product.colours) {
    for (const size of product.sizes) {
      const qty = overlay[skuId(product.id, colour, size)];
      if (qty !== undefined) stock[stockKey(colour, size)] = qty;
    }
  }
  return Object.keys(stock).length > 0 ? { ...product, stock } : product;
}

// Seed data + the admin overlay in the mock store (A2): with nothing saved, the seed as it is.
// A stored value that fails its schema is ignored (the seed wins), never trusted.
export async function loadCatalog(store: MockStore): Promise<MockCatalog> {
  const [products, categories, stock] = await Promise.all([
    store.get(KEYS.products),
    store.get(KEYS.categories),
    store.get(KEYS.stock),
  ]);
  const savedProducts = mockProductListSchema.safeParse(products);
  const savedCategories = mockCategoryListSchema.safeParse(categories);
  const savedStock = mockStockOverlaySchema.safeParse(stock);
  const base = savedProducts.success ? savedProducts.data : MOCK_PRODUCTS;
  const all = savedStock.success
    ? base.map((product) => withStock(product, savedStock.data))
    : base;
  const shown = all.filter((product) => product.status === "active");
  return {
    all,
    products: shown,
    newIds: newIds(shown),
    bestSellerIds: bestSellerIds(shown),
    categories: (savedCategories.success
      ? savedCategories.data
      : MOCK_CATEGORIES
    ).map(withSizeSet),
  };
}
