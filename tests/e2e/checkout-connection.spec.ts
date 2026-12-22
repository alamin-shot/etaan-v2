import { expect, test, type Route } from "@playwright/test";

import { reachReview } from "../helpers/checkout-e2e";
import { onServerCall } from "../helpers/server-calls-e2e";

const PLACE = "**/checkout/place-order/*";

// A lost connection while ordering (§18.8, §18.10): never two orders, never a dead end.
test("the answer is lost but the order exists: the customer lands on it", async ({
  page,
  context,
}) => {
  test.setTimeout(60_000);
  await reachReview(page, context);
  await page.route(PLACE, async (route) => {
    await route.fetch();
    await route.abort("connectionreset");
  });
  await page.getByRole("button", { name: "Place order" }).click();
  await page.waitForURL("**/order/*/success");
  await expect(page.getByText(/ET-\d{8}/)).toBeVisible();
});

test("offline: the button asks again, and ordering works once back", async ({
  page,
  context,
}) => {
  test.setTimeout(60_000);
  await reachReview(page, context);
  const abort = (route: Route) => route.abort();
  await page.route(PLACE, abort);
  const stop = await onServerCall(page, "/checkout/", abort);
  await page.getByRole("button", { name: "Place order" }).click();
  const again = page.getByRole("button", { name: "Check again" });
  await expect(again).toBeVisible({ timeout: 25_000 });
  await expect(page.getByText(/We couldn't reach the shop/)).toBeVisible();
  await stop();
  await page.unroute(PLACE, abort);
  await again.click();
  await page.waitForURL("**/order/*/success");
});
