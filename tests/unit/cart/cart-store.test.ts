import { describe, expect, it } from "vitest";

import { colourSizes } from "@/lib/cart/colour-sizes";
import { createCartStore } from "@/store/cart/create-cart-store";
import type { Cart } from "@/types/api/cart";

const money = (amount: number) => ({ amount, currency: "BDT" as const });
const line = (lineId: string, qty: number) => ({
  lineId,
  skuId: lineId,
  product: {
    id: "p1",
    slug: "a",
    name: "A",
    image: { src: "/a.webp", alt: "A", width: 4, height: 5 },
  },
  colour: { code: "navy", name: "Navy" },
  size: { code: "M", label: "M" },
  qty,
  maxQty: 10,
  unitPrice: money(100),
  lineTotal: money(100 * qty),
  stockStatus: "in_stock" as const,
  priceChanged: null,
  status: "ok" as const,
});

// Cart store (L5): the count follows the server's cart; pending marks one line at a time.
describe("cart store", () => {
  it("counts items from the cart and tracks pending lines and quick add", () => {
    const store = createCartStore();
    expect(store.getState().count).toBeNull();
    const cart: Cart = {
      id: "s",
      lines: [line("a", 2), line("b", 3)],
      pricing: { subtotal: money(500), total: money(500) },
      warnings: [],
    };
    store.getState().setCart(cart);
    expect(store.getState().count).toBe(5);
    store.getState().setPending("a", true);
    expect(store.getState().pendingLineIds).toEqual(["a"]);
    store.getState().setPending("a", false);
    expect(store.getState().pendingLineIds).toEqual([]);
    store
      .getState()
      .openQuickAdd({ id: "p1", slug: "a", name: "A", colour: "navy" });
    expect(store.getState().quickAdd?.slug).toBe("a");
    store.getState().closeQuickAdd();
    expect(store.getState().quickAdd).toBeNull();
  });

  it("lists the sizes of one colour from availability", () => {
    const sku = (skuId: string, status: "in_stock" | "out") => ({
      skuId,
      price: money(100),
      stock: { status },
    });
    const sizes = colourSizes(
      [
        sku("p1-navy-M", "in_stock"),
        sku("p1-navy-XL", "out"),
        sku("p1-white-M", "in_stock"),
      ],
      "p1",
      "navy",
    );
    expect(sizes).toEqual([
      { size: "M", skuId: "p1-navy-M", soldOut: false },
      { size: "XL", skuId: "p1-navy-XL", soldOut: true },
    ]);
  });
});
