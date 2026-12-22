import { describe, expect, it } from "vitest";

import { codeOf, dataOf } from "../../helpers/mock-admin";
import { cartCall, pickSku } from "../../helpers/mock-cart";
import { testRouter } from "../../helpers/mock-router";
import type { Cart } from "@/types/api/cart";

// Cart A (L5, D-280): server prices, 10 per line, stock and flash-sale limits.
describe("cart mock", () => {
  it("adds, adds again to the same line, changes qty and removes", async () => {
    const s = crypto.randomUUID();
    const sku = await pickSku(
      (k) => k.stock.status === "in_stock" && !k.flashSaleId,
    );
    const first = dataOf<Cart>(
      (await cartCall(s, "POST", "/cart/items", { skuId: sku.skuId, qty: 1 }))
        .body,
    );
    const again = dataOf<Cart>(
      (await cartCall(s, "POST", "/cart/items", { skuId: sku.skuId, qty: 2 }))
        .body,
    );
    expect(again.lines).toHaveLength(1);
    expect(again.lines[0]?.qty).toBe(3);
    expect(again.pricing.subtotal.amount).toBe(
      (first.lines[0]?.lineTotal.amount ?? 0) * 3,
    );
    expect(
      dataOf<{ count: number }>((await cartCall(s, "GET", "/cart/count")).body)
        .count,
    ).toBe(3);
    const over = await cartCall(s, "PATCH", `/cart/items/${sku.skuId}`, {
      qty: 11,
    });
    expect(over.status).toBe(422);
    const changed = dataOf<Cart>(
      (await cartCall(s, "PATCH", `/cart/items/${sku.skuId}`, { qty: 10 }))
        .body,
    );
    expect(changed.lines[0]?.qty).toBe(10);
    const tooMany = await cartCall(s, "POST", "/cart/items", {
      skuId: sku.skuId,
      qty: 1,
    });
    expect(codeOf(tooMany.body)).toBe("QTY_LIMIT");
    const removed = dataOf<Cart>(
      (await cartCall(s, "DELETE", `/cart/items/${sku.skuId}`)).body,
    );
    expect(removed.lines).toEqual([]);
  });

  it("refuses sold-out sizes, unknown SKUs, low stock beyond what is left, and no cart id", async () => {
    const s = crypto.randomUUID();
    const out = await pickSku((k) => k.stock.status === "out");
    expect(
      codeOf(
        (await cartCall(s, "POST", "/cart/items", { skuId: out.skuId, qty: 1 }))
          .body,
      ),
    ).toBe("OUT_OF_STOCK");
    expect(
      (
        await cartCall(s, "POST", "/cart/items", {
          skuId: "prd_nope-x-m",
          qty: 1,
        })
      ).status,
    ).toBe(404);
    const low = await pickSku(
      (k) =>
        k.stock.status === "low" && !k.flashSaleId && (k.stock.qty ?? 0) < 10,
    );
    const res = await cartCall(s, "POST", "/cart/items", {
      skuId: low.skuId,
      qty: (low.stock.qty ?? 0) + 1,
    });
    expect(res.status).toBe(409);
    expect(
      (
        await testRouter({
          method: "POST",
          path: "/cart/items",
          body: { skuId: low.skuId, qty: 1 },
        })
      ).status,
    ).toBe(422);
    expect(
      (await cartCall(crypto.randomUUID(), "DELETE", "/cart/items/whatever"))
        .status,
    ).toBe(404);
  });
});
