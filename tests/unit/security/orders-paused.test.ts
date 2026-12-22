import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  authState,
  fakes,
  resetAuthState,
} from "../../helpers/auth-handler-mocks";
import { placeOrder } from "@/lib/api-handlers/checkout/place-order";
import { startCheckout } from "@/lib/api-handlers/checkout/start-checkout";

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

const request = () =>
  new NextRequest("http://localhost/api/checkout", {
    method: "POST",
    headers: {
      host: "localhost",
      origin: "http://localhost",
      cookie: "cart_sid=0b6f4a52-3c1e-4b8a-9d2f-7e5c1a0b9d33",
      "Idempotency-Key": "7a1cf0c2-93a5-4d39-8f7e-3f6a5b1c2d4e",
    },
  });

beforeEach(() => resetAuthState({ ok: true, data: { orderId: "ord_1" } }));

describe("ORDERS_OPEN=false (plan 22 §4.11)", () => {
  it("no checkout starts and no order is placed; the backend is not asked", async () => {
    fakes.env.env.ORDERS_OPEN = "false";
    for (const answer of [
      await startCheckout(request()),
      await placeOrder(request(), "co_1"),
    ]) {
      expect(answer.status).toBe(409);
      expect((await answer.json()).error.code).toBe("ORDERS_PAUSED");
    }
    expect(authState.calls).toEqual([]);
  });

  it("open: the order goes through", async () => {
    fakes.env.env.ORDERS_OPEN = "true";
    expect((await placeOrder(request(), "co_1")).status).toBe(200);
  });
});
