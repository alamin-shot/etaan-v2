import { describe, expect, it } from "vitest";

import { codeOf, dataOf } from "../../helpers/mock-admin";
import { cartCall } from "../../helpers/mock-cart";
import { freshTestPhone, readyCheckout } from "../../helpers/mock-checkout";
import { TEST_MOCK_SETTINGS } from "../../helpers/mock-router";
import { updateProducts, updateStock } from "@/mocks/catalog/save-catalog";
import { getMockStore } from "@/mocks/store/mock-store";
import type { Cart } from "@/types/api/cart";
import type { CheckoutSession } from "@/types/api/checkout";
import type { MockProduct } from "@/types/mocks/catalog";

const store = getMockStore(TEST_MOCK_SETTINGS.store);
const change = (skuId: string, next: (product: MockProduct) => MockProduct) =>
  updateProducts(store, (all) =>
    all.map((item) => (skuId.startsWith(`${item.id}-`) ? next(item) : item)),
  );
const bagOf = async (session: string) =>
  dataOf<Cart>((await cartCall(session, "GET", "/cart")).body);

// What the shop changes while an item is in someone's bag or checkout (L6, L8).
describe("changes after adding to the bag", () => {
  it("a new price is shown in the bag and stops the order once", async () => {
    const { call, session, skuId, checkout } = await readyCheckout();
    const before = checkout.lines[0]?.unitPrice.amount ?? 0;
    await change(skuId, (item) => ({ ...item, price: item.price + 10_000 }));
    const [line] = (await bagOf(session)).lines;
    expect(line?.priceChanged).toEqual({
      from: { amount: before, currency: "BDT" },
    });

    const refused = await call("POST", "/place-order");
    expect(codeOf(refused.body)).toBe("PRICE_CHANGED");
    const now = dataOf<CheckoutSession>((await call("GET", "")).body);
    expect(now.lines[0]?.unitPrice.amount).toBe(line?.unitPrice.amount);
    expect((await call("POST", "/place-order")).status).toBe(200);
  });

  it("sold out: the line stays, costs nothing and cannot be ordered", async () => {
    const { call, session, skuId } = await readyCheckout(freshTestPhone());
    await updateStock(store, (saved) => ({ ...saved, [skuId]: 0 }));
    const bag = await bagOf(session);
    expect(bag.lines[0]).toMatchObject({
      status: "sold_out",
      lineTotal: { amount: 0 },
    });
    expect(bag.pricing.subtotal.amount).toBe(0);
    const refused = await call("POST", "/place-order");
    expect(codeOf(refused.body)).toBe("OUT_OF_STOCK");
    await updateStock(store, (saved) => ({ ...saved, [skuId]: 50 }));
  });

  it("taken off the shop: the line says so", async () => {
    const { session, skuId } = await readyCheckout(freshTestPhone());
    await change(skuId, (item) => ({ ...item, status: "archived" }));
    expect((await bagOf(session)).lines[0]?.status).toBe("unavailable");
  });
});
