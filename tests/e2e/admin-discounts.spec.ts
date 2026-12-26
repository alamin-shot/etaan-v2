import { expect, test } from "@playwright/test";

import {
  confirm,
  expectNoAxe,
  expectSaved,
  openPart,
  saveChanges,
  shown,
} from "../helpers/admin-parts-e2e";

// Discount codes (plan 24 G): make, refuse a double, change, delete; a used one is locked.
test("a discount code from start to end", async ({ page }) => {
  await openPart(page, "/discounts");
  await expectNoAxe(page);
  await page.getByRole("link", { name: "New code" }).click();
  await page.waitForLoadState("networkidle");
  const code = page.getByRole("textbox", { name: "Code", exact: true });
  await code.fill("welcome10");
  await page.getByLabel("Percent off").fill("15");
  await page.getByRole("button", { name: "Starts" }).click();
  await page.getByRole("gridcell").getByRole("button").last().click();
  await saveChanges(page, "Create");
  await expect(
    page.getByText("Another discount already uses this code."),
  ).toBeVisible();
  await code.fill("EID15");
  await saveChanges(page, "Create");
  await expect(
    page.getByRole("heading", { level: 1, name: "EID15" }),
  ).toBeVisible();
  await page.waitForLoadState("networkidle");
  await expectNoAxe(page);
  await shown(page.getByLabel("Uses in total")).fill("50");
  await saveChanges(page);
  await expectSaved(page);
  await page.getByRole("button", { name: "Delete code" }).click();
  await confirm(page, "Delete code");
  await expect(page).toHaveURL(/\/admin\/discounts$/);
  await expect(page.getByRole("table")).not.toContainText("EID15");
});

test("a used code keeps its value and can't be deleted", async ({ page }) => {
  await openPart(page, "/discounts/dis_1");
  await expect(page.getByLabel("Percent off")).toBeDisabled();
  await expect(page.getByLabel("Uses in total")).toBeEnabled();
  await expect(page.getByRole("button", { name: "Delete code" })).toHaveCount(
    0,
  );
});

test("a flash sale with products and one percent for all", async ({ page }) => {
  await openPart(page, "/discounts/flash-sales/new");
  await page.getByLabel("Name").fill("Winter sale");
  for (const name of ["Starts", "Ends"]) {
    await page.getByRole("button", { name }).click();
    const days = page.getByRole("gridcell").getByRole("button");
    await (name === "Starts" ? days.first() : days.last()).click();
  }
  await page.getByLabel("Add a product").fill("linen");
  await page.getByRole("button", { name: "Add Linen shirt" }).click();
  await page.getByLabel("Percent off for all").fill("20");
  await page.getByRole("button", { name: "Fill in the prices" }).click();
  await expect(page.getByLabel("Sale price")).toHaveValue("1200");
  await expectNoAxe(page);
  await saveChanges(page, "Create");
  await expect(
    page.getByRole("heading", { level: 1, name: "Winter sale" }),
  ).toBeVisible();
});
