import { describe, expect, it } from "vitest";

import { codeOf, dataOf } from "../../helpers/mock-admin";
import { cartCall, pickSku } from "../../helpers/mock-cart";
import {
  checkoutCall,
  openCheckout,
  readyCheckout,
  routerAfter,
  TEST_ADDRESS,
} from "../../helpers/mock-checkout";
import type { CheckoutSession } from "@/types/api/checkout";

const lowSku = () =>
  pickSku(
    (sku) =>
      sku.stock.status === "low" &&
      !sku.flashSaleId &&
      (sku.stock.qty ?? 99) < 10,
  );
const until = (checkout: CheckoutSession) => Date.parse(checkout.heldUntil);

// Stock holds (D-282 Q3): 5 minutes for a guest, again after each screen, 15 at most.
describe("checkout mock: holds", () => {
  it("the last pieces are held for the first buyer until the hold ends", async () => {
    const sku = await lowSku();
    const qty = sku.stock.qty ?? 0;
    const first = await openCheckout(sku.skuId, qty);
    expect(first.checkout.lines[0]?.qty).toBe(qty);

    const second = crypto.randomUUID();
    const item = { skuId: sku.skuId, qty: 1 };
    await cartCall(second, "POST", "/cart/items", item);
    const start = () => checkoutCall(second, "POST", "/checkout/sessions");
    expect(codeOf((await start()).body)).toBe("OUT_OF_STOCK");
    const later = await checkoutCall(
      second,
      "POST",
      "/checkout/sessions",
      undefined,
      routerAfter(6),
    );
    expect(later.status).toBe(200);

    // The first buyer comes back too late for all of them.
    const address = await checkoutCall(
      first.session,
      "PUT",
      `/checkout/${first.checkout.id}/address`,
      TEST_ADDRESS,
      routerAfter(7),
    );
    expect(codeOf(address.body)).toBe("RESERVATION_EXPIRED");
  });

  it("each screen starts the 5 minutes again, but never past 15 in all", async () => {
    const { session, checkout } = await openCheckout();
    const start = until(checkout) - 5 * 60_000;
    const save = async (minutes: number) =>
      dataOf<CheckoutSession>(
        (
          await checkoutCall(
            session,
            "PUT",
            `/checkout/${checkout.id}/address`,
            TEST_ADDRESS,
            routerAfter(minutes),
          )
        ).body,
      );
    expect(until(await save(4)) - start).toBe(9 * 60_000);
    expect(until(await save(8)) - start).toBe(13 * 60_000);
    expect(until(await save(12)) - start).toBe(15 * 60_000);
  });

  it("reading an old checkout holds nothing; ordering takes free items again", async () => {
    const { call } = await readyCheckout();
    const read = await call("GET", "", undefined, routerAfter(30));
    const { heldUntil } = dataOf<CheckoutSession>(read.body);
    expect(Date.parse(heldUntil)).toBeLessThan(
      Date.parse("2026-12-06T12:30:00+06:00"),
    );
    const order = await call(
      "POST",
      "/place-order",
      undefined,
      routerAfter(30),
    );
    expect(order.status).toBe(200);
  });
});
