import { expect, test } from "@playwright/test";

import {
  confirm,
  expectNoAxe,
  expectSaved,
  openPart,
  shown,
} from "../helpers/admin-parts-e2e";

const CSV = [
  "name,category,type,price_taka,colours,sizes,description",
  "Oxford shirt,men/shirts,shirt,1800,white,M|L,Soft cotton",
  "Broken shirt,men/shoes,shirt,1800,white,M,Soft cotton",
].join("\n");

// Import, labels, planned drafts and collections (plan 25 M).
test("import a file: good lines become drafts", async ({ page }) => {
  await openPart(page, "/products/import");
  await expectNoAxe(page);
  await page.getByLabel("Choose a CSV file").setInputFiles({
    name: "new.csv",
    mimeType: "text/csv",
    buffer: Buffer.from(CSV),
  });
  await expect(
    page.getByText("new.csv: 1 ready, 1 with a problem"),
  ).toBeVisible();
  await expect(page.getByText("This category doesn't exist.")).toBeVisible();
  await expectNoAxe(page);
  await page.getByRole("button", { name: "Import 1 as drafts" }).click();
  await expect(page.getByText("1 products added as drafts.")).toBeVisible();
  await page.goto(page.url().replace(/products.*/, "products/oxford-shirt"));

  // A date needs photos, like publishing.
  await page.getByRole("button", { name: "Goes live on" }).click();
  await page.getByRole("button", { name: "Next month" }).click();
  await page.getByRole("gridcell", { name: "15" }).first().click();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(
    shown(page.getByText("Add at least one photo for every colour")).first(),
  ).toBeVisible();
});

test("barcode labels, one of each or one per piece", async ({ page }) => {
  await openPart(page, "/products/cotton-polo");
  await expect(
    page.getByRole("link", { name: "Barcode labels" }),
  ).toHaveAttribute("href", /\/products\/cotton-polo\/labels$/);
  await page.goto(page.url().replace(/cotton-polo.*/, "cotton-polo/labels"));
  await expect(page.locator(".product-label")).toHaveCount(2);
  await expectNoAxe(page);
  await page.getByRole("link", { name: "As many as in stock" }).click();
  await expect(page.getByText(/^\d\d labels, 50 × 30 mm each/)).toBeVisible();
});

test("a collection, and a product row that shows it", async ({ page }) => {
  await openPart(page, "/collections");
  await expectNoAxe(page);
  await page.getByRole("link", { name: "New collection" }).click();
  await page
    .getByRole("textbox", { name: "Name", exact: true })
    .fill("Winter picks");
  for (const [text, name] of [
    ["linen", "Linen shirt"],
    ["polo", "Cotton polo"],
  ] as const) {
    await page.getByLabel("Add a product").fill(text);
    await page.getByRole("button", { name: `Add ${name}` }).click();
  }
  await page.getByRole("button", { name: "Move Cotton polo up" }).click();
  await expectNoAxe(page);
  await page.getByRole("button", { name: "Create" }).click();
  await page.waitForURL(/collections\/collection-/);
  await expect(
    page.getByRole("listitem").filter({ hasText: "৳" }).first(),
  ).toContainText("Cotton polo");

  await page.goto(page.url().replace(/collections.*/, "collections/eid-2027"));
  await page.getByRole("button", { name: "Delete" }).click();
  await confirm(page, "Delete");
  await expect(
    page.getByText("The home page still shows this collection."),
  ).toBeVisible();

  await page.goto(page.url().replace(/collections.*/, "content/home"));
  const row = page.getByRole("listitem").filter({ hasText: "New in" }).first();
  await row.getByRole("button", { name: "Collection" }).click();
  await page.getByRole("option", { name: "Winter picks" }).click();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expectSaved(page);
});
