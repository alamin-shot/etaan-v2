import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

import { asksFor, shopCall } from "../helpers/server-calls-e2e";
import type { Availability } from "@/types/api/catalog";

// Cart A (L5, D-280): add from the product page, the drawer, the header count, server limits.
const PRODUCT = "/p/oxford-shirt";
const sizes = (page: Page) =>
  page.getByRole("radiogroup", { name: "Select size" });

test("no size asks for one; adding opens the drawer; the count survives a reload", async ({
  page,
}) => {
  await page.goto(PRODUCT, { waitUntil: "networkidle" });
  const add = page.getByRole("button", { name: "Add to bag" });
  await add.click();
  await expect(page.getByText("Choose a size")).toBeVisible();

  await sizes(page).locator("label", { hasText: /^M/ }).click();
  await add.click();
  const drawer = page.getByRole("dialog", { name: "Your bag" });
  await expect(drawer.getByText("Oxford shirt")).toBeVisible();
  await expect(drawer.getByText("Subtotal")).toBeVisible();
  const axe = await new AxeBuilder({ page }).include("dialog[open]").analyze();
  expect(axe.violations).toEqual([]);

  await drawer
    .getByRole("button", { name: "Increase quantity of Oxford shirt" })
    .click();
  await expect(drawer.getByRole("group", { name: "Quantity" })).toContainText(
    "2",
  );
  await page.keyboard.press("Escape");

  await page.reload();
  const bag = page.getByRole("button", { name: /Bag, 2 items in your bag/i });
  await expect(bag).toBeVisible();
  await bag.click();
  await drawer.getByRole("button", { name: "Remove Oxford shirt" }).click();
  await expect(drawer.getByText("Your bag is empty")).toBeVisible();
});

test("a new visitor's page asks nothing about the bag", async ({ page }) => {
  const calls: string[] = [];
  page.on("request", (r) => asksFor(r, "/cart") && calls.push(r.url()));
  await page.goto(PRODUCT, { waitUntil: "networkidle" });
  expect(calls).toEqual([]);
});

test("the server refuses more than 10 of one line", async ({
  request,
  baseURL,
}) => {
  const origin = new URL(baseURL ?? "").origin;
  const stock = "/catalog/products/oxford-shirt/availability";
  const skus: Availability = (await shopCall(request, origin, "GET", stock))
    .body.data;
  const sku = skus.find((s) => s.stock.status === "in_stock");
  expect(sku).toBeDefined();
  const post = (qty: number) =>
    shopCall(request, origin, "POST", "/cart/items", {
      skuId: sku?.skuId,
      qty,
    });
  expect((await post(10)).status).toBe(200);
  const over = await post(1);
  expect(over.status).toBe(409);
  expect(over.body.error.code).toBe("QTY_LIMIT");
  expect((await post(11)).status).toBe(422);
});
