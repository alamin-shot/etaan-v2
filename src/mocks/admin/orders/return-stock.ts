import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { updateStock } from "@/mocks/catalog/save-catalog";
import { findAnySku } from "@/mocks/handlers/cart/find-sku";
import type { MockOrder } from "@/types/mocks/checkout";
import type { MockContext } from "@/types/mocks/handler";

// Puts an order's pieces back (cancelled, or the parcel is back in the shop). An item whose size or
// colour no longer exists is skipped.
export async function returnStock(
  { store, now }: MockContext,
  order: MockOrder,
) {
  const { all } = await loadCatalog(store);
  await updateStock(store, (saved) => {
    const next = { ...saved };
    for (const { skuId, qty } of order.lines) {
      const sku = findAnySku(all, skuId, now);
      if (sku) next[skuId] = (next[skuId] ?? sku.stock) + qty;
    }
    return next;
  });
}
