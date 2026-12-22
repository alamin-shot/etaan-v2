import { cartCall, pickSku } from "./mock-cart";
import { dataOf } from "./mock-admin";
import { TEST_MOCK_SETTINGS, testRouter } from "./mock-router";
import { createMockRouter } from "@/mocks/router";
import type { CheckoutSession } from "@/types/api/checkout";
import type { DataSourceRequest } from "@/types/data-source/request";

// Checkout calls into the mock backend (L7–L8), as one guest's bag cookie would make them.
export const TEST_ADDRESS = {
  name: "Rahim Uddin",
  phone: "+8801712345678",
  email: null,
  divisionCode: "dhaka",
  districtCode: "dhaka",
  area: "Dhanmondi",
  street: "House 1, Road 2",
  note: "",
};

// The same mock store, some minutes later.
export const routerAfter = (minutes: number) => {
  const start = new Date(TEST_MOCK_SETTINGS.now ?? 0).getTime();
  const now = new Date(start + minutes * 60_000).toISOString();
  return createMockRouter({ ...TEST_MOCK_SETTINGS, now });
};

export const checkoutCall = (
  session: string,
  method: "GET" | "POST" | "PUT",
  path: DataSourceRequest["path"],
  body?: object,
  router = testRouter,
) =>
  router({
    method,
    path,
    body,
    headers: {
      "x-cart-session": session,
      "Idempotency-Key": crypto.randomUUID(),
    },
  });

export const freshTestPhone = () =>
  `+88017${String(Math.floor(Math.random() * 1e8)).padStart(8, "0")}`;

export const plainSku = () =>
  pickSku((sku) => sku.stock.status === "in_stock" && !sku.flashSaleId);

// A new guest with one item in the bag and an open checkout.
export async function openCheckout(skuId?: string, qty = 1) {
  const session = crypto.randomUUID();
  const id = skuId ?? (await plainSku()).skuId;
  await cartCall(session, "POST", "/cart/items", { skuId: id, qty });
  const res = await checkoutCall(session, "POST", "/checkout/sessions");
  return { session, skuId: id, checkout: dataOf<CheckoutSession>(res.body) };
}

// …with the address saved, the phone confirmed and cash on delivery chosen.
export async function readyCheckout(phone = freshTestPhone(), skuId?: string) {
  const open = await openCheckout(skuId);
  const at = `/checkout/${open.checkout.id}` as const;
  const call = (
    method: "GET" | "POST" | "PUT",
    action: string,
    body?: object,
    router = testRouter,
  ) => checkoutCall(open.session, method, `${at}${action}`, body, router);
  await call("PUT", "/address", { ...TEST_ADDRESS, phone });
  await call("POST", "/phone-code");
  const code = TEST_MOCK_SETTINGS.otpCode;
  await call("POST", "/phone-code/verify", { code });
  const saved = await call("PUT", "/payment-method", { method: "cod" });
  return { ...open, call, saved };
}
