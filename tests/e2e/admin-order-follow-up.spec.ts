import { expect, test } from "@playwright/test";

import { choose } from "../helpers/admin-editor-e2e";
import {
  confirm,
  expectNoAxe,
  openPart,
  tick,
} from "../helpers/admin-parts-e2e";

// Following up orders (plan 25 J): calls, labels, filters and the CSV file.
test("calls, labels and who handles an order", async ({ page }) => {
  await openPart(page, "/orders/ord_2");
  await page.getByRole("button", { name: "Save call" }).click();
  await choose(page, "What happened", "No answer");
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Note (optional)").fill("Rang twice.");
  await dialog.getByRole("button", { name: "Save call" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole("paragraph").filter({ hasText: "Rang twice." }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Change", exact: true }).click();
  await tick(dialog.getByLabel("Gift"));
  await choose(page, "Handled by", "Test Support");
  await dialog.getByRole("button", { name: "Save", exact: true }).click();
  await expect(dialog).toHaveCount(0);
  const panel = page.getByRole("region", { name: "Order details" });
  await expect(panel).toContainText("Gift");
  await expect(panel).toContainText("Test Support");
});

test("filters, a saved view and the CSV file", async ({ page }) => {
  await openPart(page, "/orders");
  await page.getByRole("button", { name: "More filters" }).click();
  await choose(page, "Source", "Website");
  await expect(page).toHaveURL(/source=web/);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Save this view" }).click();
  await page.getByRole("dialog").getByLabel("Name").fill("Website orders");
  await confirm(page, "Save");
  const views = page.getByRole("navigation", { name: "Saved views" });
  await expect(
    views.getByRole("link", { name: "Website orders" }),
  ).toHaveAttribute("href", "/admin/orders?source=web");
  await expectNoAxe(page);
  const link = page.getByRole("link", { name: "Export CSV" });
  const href = (await link.getAttribute("href")) ?? "";
  const file = await page.request.get(new URL(href, page.url()).href);
  expect(file.headers()["content-type"]).toContain("text/csv");
  expect(await file.text()).toContain("total_taka");
});
