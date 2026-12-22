import { describe, expect, it } from "vitest";

import { codeOf, dataOf } from "../../helpers/mock-admin";
import { cartCall, pickSku } from "../../helpers/mock-cart";
import {
  checkoutCall,
  freshTestPhone,
  openCheckout,
  readyCheckout,
  TEST_ADDRESS,
} from "../../helpers/mock-checkout";
import { orderSchema } from "@/validations/api/orders/order-schemas";
import type { Cart } from "@/types/api/cart";
import type { Order } from "@/types/api/orders";

const orderIdOf = (body: unknown) => dataOf<{ orderId: string }>(body).orderId;

// Placing an order (L8, §18.8) against the mock backend.
describe("order mock", () => {
  it("one checkout makes one order, however often it is sent", async () => {
    const { call, session, skuId } = await readyCheckout();
    const both = await Promise.all([
      call("POST", "/place-order"),
      call("POST", "/place-order"),
    ]);
    const [id, second] = both.map((res) => orderIdOf(res.body));
    expect(second).toBe(id);
    expect(orderIdOf((await call("POST", "/place-order")).body)).toBe(id);

    const bag = dataOf<Cart>((await cartCall(session, "GET", "/cart")).body);
    expect(bag.lines).toEqual([]);
    const read = await checkoutCall(session, "GET", `/orders/${id}`);
    const order = orderSchema.parse(dataOf<Order>(read.body));
    expect(order.number).toMatch(/^ET-\d{8}$/);
    expect(order.status).toEqual({ delivery: "placed", money: "due" });
    expect(order.lines[0]?.skuId).toBe(skuId);
    const stranger = crypto.randomUUID();
    const other = await checkoutCall(stranger, "GET", `/orders/${id}`);
    expect(other.status).toBe(404);
  });

  it("the ordered pieces leave the stock", async () => {
    const isLow = (id?: string) =>
      pickSku(
        (sku) =>
          (id ? sku.skuId === id : !sku.flashSaleId) &&
          (sku.stock.status === "low" || id !== undefined),
      );
    const before = await isLow();
    const { call } = await readyCheckout(freshTestPhone(), before.skuId);
    expect((await call("POST", "/place-order")).status).toBe(200);
    const after = await isLow(before.skuId);
    const left = after.stock.status === "out" ? 0 : after.stock.qty;
    expect(left).toBe((before.stock.qty ?? 0) - 1);
  });

  it("a fourth order for one phone on one day is refused", async () => {
    const phone = freshTestPhone();
    for (let n = 0; n < 3; n += 1) {
      const { call } = await readyCheckout(phone);
      expect((await call("POST", "/place-order")).status).toBe(200);
    }
    const { call } = await readyCheckout(phone);
    const fourth = await call("POST", "/place-order");
    expect(fourth.status).toBe(429);
    expect(codeOf(fourth.body)).toBe("ORDER_LIMIT");
  });

  it("nothing can be ordered before the screens are finished", async () => {
    const { session, checkout } = await openCheckout();
    const at = `/checkout/${checkout.id}` as const;
    const early = await checkoutCall(session, "POST", `${at}/place-order`);
    expect(codeOf(early.body)).toBe("CHECKOUT_INCOMPLETE");
    await checkoutCall(session, "PUT", `${at}/address`, TEST_ADDRESS);
    const stillEarly = await checkoutCall(session, "POST", `${at}/place-order`);
    expect(codeOf(stillEarly.body)).toBe("CHECKOUT_INCOMPLETE");
  });
});
