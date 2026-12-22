import { CATALOG_STORE_KEYS as KEYS } from "@/constants/catalog/product-status";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { mockStockOverlaySchema } from "@/mocks/catalog/catalog-schemas";
import { createQueue } from "@/mocks/helpers/create-queue";
import type {
  MockCategory,
  MockProduct,
  MockStockOverlay,
} from "@/types/mocks/catalog";
import type { MockStore } from "@/types/mocks/store";

// Admin writes read, change and save a whole list: one at a time, so two saves never overwrite
// each other (the same idea as the audit store).
const serialize = createQueue();

// Saved products never carry the merged stock map: stock lives in its own record.
function withoutStock(product: MockProduct): MockProduct {
  const { stock, ...rest } = product;
  return stock === undefined ? product : rest;
}

export const updateProducts = (
  store: MockStore,
  change: (products: MockProduct[]) => MockProduct[],
) =>
  serialize(async () => {
    const next = change((await loadCatalog(store)).all);
    await store.set(KEYS.products, next.map(withoutStock));
    return next;
  });

export const updateCategories = (
  store: MockStore,
  change: (categories: MockCategory[]) => MockCategory[],
) =>
  serialize(async () => {
    const next = change((await loadCatalog(store)).categories);
    await store.set(KEYS.categories, next);
    return next;
  });

export const updateStock = (
  store: MockStore,
  change: (stock: MockStockOverlay) => MockStockOverlay,
) =>
  serialize(async () => {
    const saved = mockStockOverlaySchema.safeParse(await store.get(KEYS.stock));
    const next = change(saved.success ? saved.data : {});
    await store.set(KEYS.stock, next);
    return next;
  });
