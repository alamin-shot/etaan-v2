import { expect, test } from "@playwright/test";

import {
  expectNoAxe,
  openPart,
  saveChanges,
  tick,
} from "../helpers/admin-parts-e2e";
import { addPicture } from "../helpers/admin-picture-e2e";

// Plan 27: a code for a category, with its picture on the home page while it runs.
test("a code for one category, shown on the home page", async ({ page }) => {
  await openPart(page, "/discounts/new");
  await page.getByRole("textbox", { name: "Code", exact: true }).fill("MEN20");
  await page.getByLabel("Percent off").fill("20");
  await page.getByText("Chosen categories").click();
  await saveChanges(page, "Create");
  await expect(page.getByText("Choose at least one category.")).toBeVisible();
  await tick(page.getByRole("checkbox", { name: "Men", exact: true }));
  for (const label of ["Picture for computers", "Picture for phones"]) {
    const group = await addPicture(page, label);
    await group.getByRole("textbox").fill("20% off for men");
  }
  await page.getByLabel("Link", { exact: true }).fill("/c/men");
  await expectNoAxe(page);
  await saveChanges(page, "Create");
  await expect(
    page.getByRole("heading", { level: 1, name: "MEN20" }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("checkbox", { name: "Men", exact: true }),
  ).toBeChecked();

  const home = new URL("/", page.url()).toString();
  await expect(async () => {
    const html = await (await page.request.get(home)).text();
    expect(html).toContain('alt="20% off for men"');
    // The running flash sale has a picture too, above its countdown.
    expect(html).toMatch(/data-flash-sale[^]*alt="Winter sale picture"/);
  }).toPass({ timeout: 15_000 });
});

test("a code for one product, and free delivery for all", async ({ page }) => {
  await openPart(page, "/discounts/new");
  await page.getByText("Chosen products").click();
  await page.getByLabel("Add a product").fill("linen");
  await page.getByRole("button", { name: "Add Linen shirt" }).click();
  await expect(
    page.getByRole("button", { name: "Remove Linen shirt" }),
  ).toBeVisible();
  await expectNoAxe(page);
  await page.getByText("Free delivery", { exact: true }).click();
  await expect(
    page.getByText("Free delivery always works for the whole shop."),
  ).toBeVisible();
});

test("a whole category into a flash sale", async ({ page }) => {
  await openPart(page, "/discounts/flash-sales/new");
  await page.getByLabel("Add a whole category").first().click();
  await page.getByRole("option", { name: "Men", exact: true }).click();
  await page.getByRole("button", { name: "Add its products" }).click();
  await expect(page.getByText("2 products added.")).toBeVisible();
  await expect(page.getByLabel("Sale price")).toHaveCount(2);
  await page.getByRole("button", { name: "Remove Cotton polo" }).click();
  await expect(page.getByLabel("Sale price")).toHaveCount(1);
  await expectNoAxe(page);
});
