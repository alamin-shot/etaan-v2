import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { authState, resetAuthState } from "../../helpers/auth-handler-mocks";
import { TEST_ADDRESS } from "../../helpers/mock-checkout";
import { checkoutStep } from "@/lib/api-handlers/checkout/checkout-step";
import { placeOrder } from "@/lib/api-handlers/checkout/place-order";
import { startCheckout } from "@/lib/api-handlers/checkout/start-checkout";
import { addressSchema } from "@/validations/api/checkout/address-schema";

const helpers = vi.hoisted(
  () => () => import("../../helpers/auth-handler-mocks"),
);
vi.mock("@/config/env", async () => (await helpers()).fakes.env);
vi.mock("@/config/env-public", async () => (await helpers()).fakes.publicEnv);
vi.mock(
  "@/lib/security/bot-check",
  async () => (await helpers()).fakes.botCheck,
);
vi.mock(
  "@/lib/rate-limit/rate-limiter",
  async () => (await helpers()).fakes.rateLimiter,
);
vi.mock(
  "@/lib/data-source/call-data-source",
  async () => (await helpers()).fakes.callDataSource,
);

const BAG = "cart_sid=0b6f4a52-3c1e-4b8a-9d2f-7e5c1a0b9d33";
const call = (init: { cookie?: string; origin?: string; key?: string } = {}) =>
  new NextRequest("http://localhost/api/checkout/co_1/place-order", {
    method: "POST",
    body: JSON.stringify(TEST_ADDRESS),
    headers: {
      host: "localhost",
      origin: init.origin ?? "http://localhost",
      "content-type": "application/json",
      cookie: init.cookie ?? BAG,
      ...(init.key && { "Idempotency-Key": init.key }),
    },
  });
const key = "7a1cf0c2-93a5-4d39-8f7e-3f6a5b1c2d4e";
const step = {
  id: "co_1",
  method: "PUT",
  action: "address",
  body: addressSchema,
} as const;

beforeEach(() =>
  resetAuthState({
    ok: true,
    data: { id: "co_1", step: "payment", orderId: null, address: TEST_ADDRESS },
  }),
);

// Our own checkout endpoints (L7–L8, §14.6, §18): what they refuse before the backend is asked.
describe("checkout handlers", () => {
  it("the answer to the browser never holds the address", async () => {
    const res = await checkoutStep(call(), step);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      data: { id: "co_1", step: "payment", orderId: null },
    });
  });

  it("another site, a bot, too many tries and a missing key are stopped", async () => {
    const elsewhere = call({ key, origin: "https://evil.test" });
    expect((await placeOrder(elsewhere, "co_1")).status).toBe(403);
    expect((await placeOrder(call(), "co_1")).status).toBe(422);
    expect((await placeOrder(call({ key }), "../orders")).status).toBe(404);
    authState.limitedRules = ["place-order-cart"];
    expect((await placeOrder(call({ key }), "co_1")).status).toBe(429);
    authState.bot = true;
    expect((await placeOrder(call({ key }), "co_1")).status).toBe(403);
    expect((await startCheckout(call())).status).toBe(403);
    expect(authState.calls).toEqual([]);
  });

  it("without a bag or a sign-in there is no checkout; an expiring sign-in renews first", async () => {
    const nobody = await checkoutStep(call({ cookie: "x=1" }), step);
    expect(nobody.status).toBe(404);
    const expired = await checkoutStep(call({ cookie: `${BAG}; sx=1` }), step);
    expect((await expired.json()).error.code).toBe("TOKEN_EXPIRED");
    expect(authState.calls).toEqual([]);
  });

  it("only the key and the bag go to the backend, never an amount", async () => {
    authState.result = { ok: true, data: { orderId: "ord_1" } };
    const res = await placeOrder(call({ key }), "co_1");
    expect(await res.json()).toEqual({ data: { orderId: "ord_1" } });
    expect(authState.calls).toHaveLength(1);
    expect(authState.calls[0]).toMatchObject({
      path: "/checkout/co_1/place-order",
      headers: { "Idempotency-Key": key },
    });
    expect(authState.calls[0]).not.toHaveProperty("body");
  });
});
