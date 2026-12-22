import { describe, expect, it } from "vitest";

import { codeOf, dataOf } from "../../helpers/mock-admin";
import { placeTestOrder } from "../../helpers/mock-admin-orders";
import { checkoutCall, freshTestPhone } from "../../helpers/mock-checkout";
import { signUpByPhone } from "../../helpers/mock-auth";
import { testRouter } from "../../helpers/mock-router";
import { orderTrackingSchema } from "@/validations/api/orders/tracking-schemas";
import type { Order, OrderSummary } from "@/types/api/orders";

const track = (orderNumber: string, phone: string) =>
  testRouter({
    method: "POST",
    path: "/orders/track",
    body: { orderNumber, phone },
  });

// Tracking, linking and "My orders" (L9).
describe("customer orders mock", () => {
  it("tracking: number and phone must match; the answer names nobody", async () => {
    const phone = freshTestPhone();
    const order = await placeTestOrder(phone);
    const { number } = dataOf<Order>((await order.read()).body);
    const found = await track(number, phone);
    expect(orderTrackingSchema.strict().parse(dataOf(found.body)).number).toBe(
      number,
    );
    expect(JSON.stringify(found.body)).not.toMatch(/Rahim|Dhanmondi|88017/);
    const wrongPhone = await track(number, freshTestPhone());
    const wrongNumber = await track("ET-00000000", phone);
    expect(wrongPhone.status).toBe(404);
    expect(wrongPhone.body).toEqual(wrongNumber.body);
  });

  it("signing in links this device's order and those with the same phone", async () => {
    const phone = freshTestPhone();
    const samePhone = await placeTestOrder(phone);
    const here = await placeTestOrder();
    const foreign = await placeTestOrder();
    const token = await signUpByPhone(phone);
    const call = (
      method: "GET" | "POST",
      path: `/${string}`,
      session: string,
      body?: object,
    ) =>
      testRouter({
        method,
        path,
        body,
        headers: {
          authorization: `Bearer ${token}`,
          "x-cart-session": session,
        },
      });
    const claim = (orderId: string) =>
      call("POST", "/orders/claim", here.session, { orderId });
    expect(
      dataOf<{ linked: string[] }>((await claim(here.id)).body).linked.sort(),
    ).toEqual([here.id, samePhone.id].sort());
    expect((await claim(foreign.id)).body).toMatchObject({
      data: { linked: [] },
    });
    const mine = await call("GET", "/orders", crypto.randomUUID());
    const ids = dataOf<OrderSummary[]>(mine.body).map((order) => order.id);
    expect(ids.sort()).toEqual([here.id, samePhone.id].sort());
    const other = crypto.randomUUID();
    expect((await call("GET", `/orders/${here.id}`, other)).status).toBe(200);
    expect((await call("GET", `/orders/${foreign.id}`, other)).status).toBe(
      404,
    );
    const guest = await checkoutCall(other, "GET", "/orders");
    expect(codeOf(guest.body)).toBe("UNAUTHENTICATED");
  });
});
