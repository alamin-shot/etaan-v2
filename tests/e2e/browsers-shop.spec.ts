import { expect, test } from "@playwright/test";

import { openBagFrom } from "../helpers/browsers-e2e";
import { fillAddress, payOnDelivery } from "../helpers/checkout-e2e";
import { track } from "../helpers/orders-e2e";
import { openPage } from "../helpers/open-page";

// The main way through the shop in Firefox and Safari's engine, on a computer and on phones
// (plan 22 §4.9). Chrome on a computer runs all the other specs.
test("find a product, order it and track it", async ({ page, context }) => {
  test.setTimeout(90_000);
  const problems: string[] = [];
  page.on("pageerror", ({ message }) => {
    // Safari's engine reports a page loaded ahead and then left behind as an error; it is none.
    const leftBehind = /_rsc=\S+ due to access control checks/.test(message);
    if (!leftBehind) problems.push(message);
  });

  await openPage(page, "/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await page.goto("/c/men/shirts", { waitUntil: "networkidle" });
  const card = page.getByRole("main").getByRole("link", { name: /Oxford/ });
  await card.first().click();
  await page.waitForURL("**/p/*");

  const drawer = await openBagFrom(page);
  const wide = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(wide).toBeLessThanOrEqual(0);
  await drawer.getByRole("button", { name: "Checkout" }).click();
  await page.waitForURL("**/checkout/address?cid=*");
  const phone = await fillAddress(page);
  await payOnDelivery(page, context, phone);
  await page.getByRole("button", { name: "Place order" }).click();
  await page.waitForURL("**/order/*/success");
  const placed = await page.getByText(/ET-\d{8}/).textContent();
  const number = /ET-\d{8}/.exec(placed ?? "")?.[0] ?? "";

  await page.goto("/track", { waitUntil: "networkidle" });
  await track(page, number, phone);
  await expect(
    page.getByRole("list", { name: "Order progress" }),
  ).toBeVisible();
  expect(problems).toEqual([]);
});

test("search results, and the dark theme kept after a reload", async ({
  page,
}) => {
  await page.goto("/search?q=shirt", { waitUntil: "networkidle" });
  await expect(
    page.getByRole("main").getByRole("listitem").first(),
  ).toBeVisible();
  await page.evaluate(() => localStorage.setItem("theme", "dark"));
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
