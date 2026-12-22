import { expect, it } from "vitest";

import { dataOf } from "../../helpers/mock-admin";
import {
  placeTestOrder,
  readAdminOrder,
  staffCaller,
} from "../../helpers/mock-admin-orders";
import { signUpByPhone } from "../../helpers/mock-auth";
import { freshTestPhone, openCheckout } from "../../helpers/mock-checkout";
import { testRouter } from "../../helpers/mock-router";
import type { AdminOrder } from "@/types/api/admin/orders";

// Same answers as the real backend (D-288).
it("a note keeps the order's version", async () => {
  const { id } = await placeTestOrder();
  const owner = await staffCaller();
  const { version } = await readAdminOrder(owner, id);
  const path = `/admin/orders/${id}/notes` as const;
  const noted = await owner("POST", path, { text: "Call after 5 pm" });
  expect(dataOf<AdminOrder>(noted.body)).toMatchObject({ version });
});

it("a customer's checkout is unknown to another customer on the same device", async () => {
  const session = crypto.randomUUID();
  const { skuId } = await openCheckout();
  const as = (token: string, method: "GET" | "POST", path: `/${string}`) =>
    testRouter({
      method,
      path,
      body: { skuId, qty: 1 },
      headers: { "x-cart-session": session, authorization: `Bearer ${token}` },
    });
  const first = await signUpByPhone(freshTestPhone());
  const second = await signUpByPhone(freshTestPhone());
  await as(first, "POST", "/cart/items");
  const started = await as(first, "POST", "/checkout/sessions");
  const { id } = dataOf<{ id: string }>(started.body);
  expect((await as(first, "GET", `/checkout/${id}`)).status).toBe(200);
  expect((await as(second, "GET", `/checkout/${id}`)).status).toBe(404);
});
