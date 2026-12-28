import { readFile } from "node:fs/promises";

import { expect, type Page } from "@playwright/test";

const FILE = "public/mock/banners/promo-sale-mobile.webp";

/** Puts a real picture into an image field and waits until it is stored. */
export async function addPicture(page: Page, label: string) {
  const group = page.getByRole("group", { name: label, exact: true });
  await group.locator("input[type=file]").setInputFiles({
    name: "picture.webp",
    mimeType: "image/webp",
    buffer: await readFile(FILE),
  });
  await expect(group.locator("img")).toBeVisible({ timeout: 15_000 });
  return group;
}
