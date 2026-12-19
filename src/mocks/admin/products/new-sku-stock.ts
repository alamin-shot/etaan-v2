import { updateStock } from "@/mocks/catalog/save-catalog";
import { skuId, stockKey } from "@/mocks/helpers/sku-id";
import type { MockProduct } from "@/types/mocks/catalog";
import type { MockStore } from "@/types/mocks/store";

// Colours and sizes a save added start at 0 (L2, D-267): nothing sells before it's counted.
// `before` is null for a new product (every SKU is new).
export function zeroNewSkus(
  store: MockStore,
  after: MockProduct,
  before: MockProduct | null,
) {
  const zeros: Record<string, number> = {};
  for (const colour of after.colours) {
    for (const size of after.sizes) {
      const known =
        before?.colours.includes(colour) && before.sizes.includes(size);
      if (!known) zeros[skuId(after.id, colour, size)] = 0;
    }
  }
  if (Object.keys(zeros).length === 0) return Promise.resolve();
  return updateStock(store, (stock) => ({ ...stock, ...zeros })).then(
    () => undefined,
  );
}

// A product's own stock map with every SKU at 0 (a fresh copy, before the store is read again).
export const zeroStock = (product: MockProduct) =>
  Object.fromEntries(
    product.colours.flatMap((colour) =>
      product.sizes.map((size) => [stockKey(colour, size), 0]),
    ),
  );
