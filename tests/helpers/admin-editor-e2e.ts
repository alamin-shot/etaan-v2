import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

import { adminUrl, staffSignIn } from "./admin-e2e";

// Shared steps for the product editor specs (A2 batch 4, D-262), on the isolated admin-data server.
export async function openAs(
  page: Page,
  baseURL: string | undefined,
  path: string,
) {
  await page.goto(adminUrl(baseURL, "/"));
  await staffSignIn(page, "catalog@staff.test");
  await page.goto(adminUrl(baseURL, path));
}

// Our own select: open its button (by label), then pick the option.
export async function choose(page: Page, label: string, option: string) {
  await page.getByRole("button", { name: label, exact: true }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
}

export const tab = (page: Page, name: string) =>
  page.getByRole("tab", { name, exact: true }).click();

// Creates a draft shirt and waits for its editor; returns the editor path.
export async function createProduct(page: Page, name: string, slug: string) {
  await page.getByRole("textbox", { name: "Name", exact: true }).fill(name);
  await page
    .getByRole("textbox", { name: "Web address", exact: true })
    .fill(slug);
  await page
    .getByRole("textbox", { name: "Description", exact: true })
    .fill("Made by the e2e test.");
  await choose(page, "Category", "Men · Shirts");
  await choose(page, "Type", "Shirt");
  await tab(page, "Variants");
  await choose(page, "Add colour", "White");
  const size = page.getByRole("checkbox", { name: "M", exact: true });
  await expect(async () => {
    if (!(await size.isChecked())) {
      await size.focus();
      await page.keyboard.press("Space");
    }
    await expect(size).toBeChecked({ timeout: 1_000 });
  }).toPass();
  await page.getByRole("textbox", { name: "Price", exact: true }).fill("1500");
  await page.getByRole("button", { name: "Create product" }).click();
  await expect(page).toHaveURL(/\/products\/prd_[a-z0-9]+/);
  return new URL(page.url()).pathname;
}
