import { describe, expect, it } from "vitest";

import { codeOf, dataOf } from "../../helpers/mock-admin";
import { cartCall, pickSku } from "../../helpers/mock-cart";
import {
  checkoutCall,
  openCheckout,
  readyCheckout,
  TEST_ADDRESS,
} from "../../helpers/mock-checkout";
import type { CheckoutSession } from "@/types/api/checkout";

// The checkout screens (L7–L8) against the mock backend.
describe("checkout mock: screens", () => {
  it("an empty bag cannot start; a bag starts on the address screen", async () => {
    const empty = await checkoutCall(
      crypto.randomUUID(),
      "POST",
      "/checkout/sessions",
    );
    expect(codeOf(empty.body)).toBe("CART_EMPTY");
    const { checkout } = await openCheckout();
    expect(checkout).toMatchObject({
      step: "address",
      orderId: null,
      pricing: { delivery: null },
    });
  });

  it("the address sets zone, fee and days; the next screen is payment", async () => {
    const { session, checkout } = await openCheckout();
    const path = `/checkout/${checkout.id}/address` as const;
    const inside = dataOf<CheckoutSession>(
      (await checkoutCall(session, "PUT", path, TEST_ADDRESS)).body,
    );
    expect(inside.step).toBe("payment");
    expect(inside.delivery?.zone).toBe("inside_dhaka");
    const outside = dataOf<CheckoutSession>(
      (
        await checkoutCall(session, "PUT", path, {
          ...TEST_ADDRESS,
          districtCode: "gazipur",
        })
      ).body,
    );
    expect(outside.delivery?.zone).toBe("outside_dhaka");
    const { subtotal, delivery, total } = outside.pricing;
    expect(total.amount).toBe(subtotal.amount + (delivery?.amount ?? 0));
    const wrong = { ...TEST_ADDRESS, divisionCode: "khulna" };
    const refused = await checkoutCall(session, "PUT", path, wrong);
    expect(refused.status).toBe(422);
  });

  it("cash on delivery asks for a phone code first; then the review opens", async () => {
    const { session, checkout } = await openCheckout();
    const at = `/checkout/${checkout.id}` as const;
    await checkoutCall(session, "PUT", `${at}/address`, TEST_ADDRESS);
    const cod = { method: "cod" };
    const first = await checkoutCall(
      session,
      "PUT",
      `${at}/payment-method`,
      cod,
    );
    expect(codeOf(first.body)).toBe("COD_OTP_REQUIRED");
    const { saved } = await readyCheckout();
    expect(dataOf<CheckoutSession>(saved.body).step).toBe("review");
  });

  it("someone else's checkout looks like one that does not exist", async () => {
    const { checkout } = await openCheckout();
    const at = `/checkout/${checkout.id}` as const;
    const other = await checkoutCall(crypto.randomUUID(), "GET", at);
    expect(other.status).toBe(404);
  });

  it("starting again from the bag keeps the checkout and its address", async () => {
    const { session, checkout } = await openCheckout();
    const at = `/checkout/${checkout.id}` as const;
    await checkoutCall(session, "PUT", `${at}/address`, TEST_ADDRESS);
    const sku = await pickSku(
      (item) => item.stock.status === "in_stock" && !item.flashSaleId,
    );
    await cartCall(session, "PATCH", `/cart/items/${sku.skuId}`, { qty: 2 });
    const again = dataOf<CheckoutSession>(
      (await checkoutCall(session, "POST", "/checkout/sessions")).body,
    );
    expect(again.id).toBe(checkout.id);
    expect(again.address).toMatchObject({ street: "House 1, Road 2" });
    expect(again.lines[0]?.qty).toBe(2);
  });
});
