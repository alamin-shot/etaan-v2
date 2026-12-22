import { expect } from "vitest";

import { dataOf, staffSignIn } from "./mock-admin";
import { checkoutCall, readyCheckout } from "./mock-checkout";
import { testRouter } from "./mock-router";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import type { DataSourceRequest } from "@/types/data-source/request";

// Staff calls on orders (L10–L11) in the mock backend.
export async function staffCaller(email?: string) {
  const { tokens } = await staffSignIn(email);
  return (
    method: DataSourceRequest["method"],
    path: DataSourceRequest["path"],
    body?: object,
    query?: Record<string, string>,
  ) =>
    testRouter({
      method,
      path,
      body,
      query,
      headers: { authorization: `Bearer ${tokens.accessToken}` },
    });
}

export type StaffCall = Awaited<ReturnType<typeof staffCaller>>;

export const TEST_COURIER = {
  courier: "pathao",
  trackingNumber: "PT-1",
  url: "https://pathao.test/PT-1",
};

// A real guest order, as the shop makes it.
export async function placeTestOrder(phone?: string) {
  const { call, session, skuId } = await readyCheckout(phone);
  const res = await call("POST", "/place-order");
  const id = dataOf<{ orderId: string }>(res.body).orderId;
  const read = () => checkoutCall(session, "GET", `/orders/${id}`);
  return { id, session, skuId, read };
}

export async function readAdminOrder(staff: StaffCall, id: string) {
  const res = await staff("GET", `/admin/orders/${id}`);
  expect(res.status).toBe(200);
  return adminOrderSchema.parse(dataOf(res.body));
}

// Moves an order through these steps with the version it has at that moment.
export async function moveTo(staff: StaffCall, id: string, ...steps: string[]) {
  let last = await staff("GET", `/admin/orders/${id}`);
  for (const to of steps) {
    const { version } = await readAdminOrder(staff, id);
    last = await staff("POST", `/admin/orders/${id}/status`, {
      to,
      version,
      ...(to === "shipped" ? { courier: TEST_COURIER } : {}),
      ...(to === "cancelled" ? { reason: "Customer called" } : {}),
    });
  }
  return last;
}
