import { expect, test } from "@playwright/test";

import { reachReview } from "../helpers/checkout-e2e";

const PLACE = "**/api/checkout/*/place-order";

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
  await page.route("**/api/checkout/**", (route) => route.abort());
  await page.getByRole("button", { name: "Place order" }).click();
  const again = page.getByRole("button", { name: "Check again" });
  await expect(again).toBeVisible({ timeout: 25_000 });
  await expect(page.getByText(/We couldn't reach the shop/)).toBeVisible();
  await page.unroute("**/api/checkout/**");
  await again.click();
  await page.waitForURL("**/order/*/success");
});
