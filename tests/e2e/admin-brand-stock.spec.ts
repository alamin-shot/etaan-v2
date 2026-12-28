import { expect, test } from "@playwright/test";

import {
  expectNoAxe,
  expectSaved,
  openPart,
  saveChanges,
} from "../helpers/admin-parts-e2e";
import { addPicture } from "../helpers/admin-picture-e2e";

// Plan 27: logo and tab icon from Settings, then without them again.
test("a logo and a tab icon, and back", async ({ page }) => {
  await openPart(page, "/settings");
  await addPicture(page, "Logo");
  const icon = await addPicture(page, "Tab icon");
  await expect(icon.locator("img")).toHaveAttribute("width", "512");
  await expectNoAxe(page);
  await saveChanges(page);
  await expectSaved(page);
  const home = new URL("/", page.url()).toString();
  const html = async () => (await page.request.get(home)).text();
  await expect(async () => {
    expect(await html()).toMatch(/<link rel="icon" href="\/media\/med_/);
    expect(await html()).toMatch(/<header[^]*media%2Fmed_[^]*<\/header>/);
  }).toPass({ timeout: 15_000 });
  const file = /rel="icon" href="([^"]+)"/.exec(await html())?.[1] ?? "";
  const picture = await page.request.get(new URL(file, home).toString());
  expect(picture.headers()["content-type"]).toBe("image/png");

  for (const name of ["Logo", "Tab icon"])
    await page
      .getByRole("group", { name, exact: true })
      .getByRole("button", { name: /remove/i })
      .click();
  await saveChanges(page);
  await expect(async () => {
    expect(await html()).toMatch(/<link rel="icon" href="\/icon.svg"/);
  }).toPass({ timeout: 15_000 });
});

test("two damaged shirts leave the stock, with the reason", async ({
  page,
}) => {
  await openPart(page, "/stock?stock=all");
  await page.getByRole("button", { name: "Add or remove stock" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Save change" }).click();
  await expect(dialog.getByText("Choose a reason.")).toBeVisible();
  await dialog.getByLabel("Reason").first().click();
  await page.getByRole("option", { name: "Damaged" }).click();
  await dialog.getByLabel("Add a product").fill("plain");
  await dialog.getByRole("button", { name: "Add Plain tee" }).click();
  await dialog
    .getByRole("button", { name: "Add Plain tee, White · L" })
    .click();
  await dialog.getByLabel("Pieces of Plain tee, White · L").fill("2");
  await expectNoAxe(page);
  await dialog.getByRole("button", { name: "Save change" }).click();
  await expect(dialog).toBeHidden();
  await page.goto(page.url().replace(/stock\?.*/, "stock/history"));
  const row = page.getByRole("row").filter({ hasText: "Plain tee" }).first();
  await expect(row).toContainText("Damaged");
  await expect(row).toContainText("2");
});

test("the stock report, one product, and its file", async ({ page }) => {
  await openPart(page, "/reports?kind=stock");
  const table = page.getByRole("table");
  await expect(table).toContainText("Stock value");
  await expect(
    page.getByText(/Products without a known cost: 1/),
  ).toBeVisible();
  await expectNoAxe(page);
  await table.getByRole("link", { name: "Linen shirt" }).click();
  await expect(page).toHaveURL(/product=linen-shirt/);
  await expect(table).toContainText("Colour");
  const [file] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("link", { name: "Download CSV" }).click(),
  ]);
  expect(file.suggestedFilename()).toMatch(/^stock-/);
  await page.getByRole("link", { name: "All products" }).click();
  await expect(page).not.toHaveURL(/product=/);
});
