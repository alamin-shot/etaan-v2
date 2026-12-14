import { createHmac } from "node:crypto";

import { expect, test } from "@playwright/test";
import type { APIRequestContext } from "@playwright/test";

import { E2E_REVALIDATE_SECRET } from "../../playwright.config";

const body = JSON.stringify({ tags: ["nav", "price:prd_001"] });
const sign = (timestamp: string, raw: string) =>
  `sha256=${createHmac("sha256", E2E_REVALIDATE_SECRET).update(`${timestamp}.${raw}`).digest("hex")}`;
const post = (
  request: APIRequestContext,
  headers: Record<string, string>,
  data = body,
) =>
  request.post("/api/revalidate", {
    data,
    headers: { "content-type": "application/json", ...headers },
  });

test.describe("signed /api/revalidate (D-153)", () => {
  // Needs a server started by Playwright (it sets the test secret); a reused dev server without
  // REVALIDATE_SECRET answers 404, and the handler is then covered by the unit tests only.
  test.beforeEach(async ({ request }) => {
    const probe = await request.post("/api/revalidate", { data: "{}" });
    test.skip(
      probe.status() === 404,
      "server has no REVALIDATE_SECRET (reused dev server)",
    );
  });

  test("accepts a correctly signed request", async ({ request }) => {
    const now = String(Math.floor(Date.now() / 1000));
    expect(
      (
        await post(request, {
          "x-timestamp": now,
          "x-signature": sign(now, body),
        })
      ).status(),
    ).toBe(204);
  });

  test("rejects missing, wrong and expired signatures", async ({ request }) => {
    const now = String(Math.floor(Date.now() / 1000));
    const old = String(Math.floor(Date.now() / 1000) - 600);
    expect((await post(request, {})).status()).toBe(401);
    expect(
      (
        await post(request, {
          "x-timestamp": now,
          "x-signature": sign(now, "{}"),
        })
      ).status(),
    ).toBe(401);
    expect(
      (
        await post(request, {
          "x-timestamp": old,
          "x-signature": sign(old, body),
        })
      ).status(),
    ).toBe(401);
  });

  test("rejects a signed body with invalid tags", async ({ request }) => {
    const now = String(Math.floor(Date.now() / 1000));
    const bad = JSON.stringify({ tags: ["Not A Tag!"] });
    expect(
      (
        await post(
          request,
          { "x-timestamp": now, "x-signature": sign(now, bad) },
          bad,
        )
      ).status(),
    ).toBe(422);
  });
});
