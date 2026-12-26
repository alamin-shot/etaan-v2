import { expect, test } from "@playwright/test";

import { choose } from "../helpers/admin-editor-e2e";
import { expectNoAxe, openPart, shown, tick } from "../helpers/admin-parts-e2e";

// The order desk (plan 25 J), on the server whose backend is the stub.
test("take an order by phone, then change its items", async ({ page }) => {
  await openPart(page, "/orders");
  await page.getByRole("link", { name: "New order" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "New order" }),
  ).toBeVisible();
  await page.getByLabel("Add a product").fill("linen");
  await page.getByRole("button", { name: "Add Linen shirt" }).click();
  await page
    .getByRole("button", { name: "Add Linen shirt, White · M" })
    .click();
  await page
    .getByRole("button", { name: "One more Linen shirt, White · M" })
    .click();
  await expect(shown(page.getByText("৳3,000")).first()).toBeVisible();

  // A known number brings its customer and last address.
  await page
    .getByRole("textbox", { name: "Mobile number" })
    .fill("01711000002");
  await expect(page.getByText(/^Rafi Karim has \d+ orders here/)).toBeVisible();
  await page.getByRole("button", { name: "Use the last address" }).click();
  await expect(page.getByLabel("Full name", { exact: true })).toHaveValue(
    "Rafi Karim",
  );
  await page.getByText("Percent", { exact: true }).click();
  await page.getByLabel("Percent off").fill("10");
  await page.getByLabel("Reason").fill("Second order this week");
  await choose(page, "Where it came from", "Phone");
  await tick(page.getByLabel("The customer has confirmed this order"));
  await expect(shown(page.getByText("৳2,770"))).toBeVisible();
  await expectNoAxe(page);
  await page.getByRole("button", { name: "Create", exact: true }).click();

  await page.waitForURL(/\/orders\/ord_staff_/);
  const main = page.getByRole("main");
  await expect(
    main.getByText("Discount reason: Second order this week"),
  ).toBeVisible();
  await expect(main.getByText("Confirmed").first()).toBeVisible();
  await page.waitForLoadState("networkidle");
  await expectNoAxe(page);

  await page.getByRole("button", { name: "Change items" }).click();
  const drawer = page.getByRole("dialog");
  await drawer.getByRole("button", { name: /^One less Linen shirt/ }).click();
  await expect(drawer.getByText("৳1,270")).toBeVisible();
  await drawer.getByRole("button", { name: "Save items" }).click();
  await expect(drawer).toHaveCount(0);
  await expect(shown(main.getByText("৳1,270")).first()).toBeVisible();
});

test("a new order says what is missing", async ({ page }) => {
  await openPart(page, "/orders/new", "support");
  await page.getByRole("button", { name: "Create", exact: true }).click();
  await expect(page.getByText("Add at least one item.")).toBeVisible();
  await expect(
    page.getByText("Choose where the order came from."),
  ).toBeVisible();
  // Support may take orders but not confirm them.
  await expect(
    page.getByLabel("The customer has confirmed this order"),
  ).toHaveCount(0);
});
