import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import {
  expectNoAxe,
  expectSaved,
  openPart,
  saveChanges,
} from "../helpers/admin-parts-e2e";
import { openReady } from "../helpers/admin-orders-e2e";
import { REAL_URL } from "../helpers/e2e-servers";

// One video for a banner (D-344): sent in pieces, prepared, saved without pictures, played in the shop.
test("a banner with a video and no pictures", async ({ page }) => {
  test.setTimeout(60_000);
  await openPart(page, "/content/home");
  await page.getByLabel("Add a section").first().click();
  await page.getByRole("option", { name: "Banner without text" }).click();
  await page.getByRole("button", { name: "Add", exact: true }).click();
  const field = page.getByRole("group", {
    name: "Video for computers and phones",
  });
  await expect(field).toBeVisible();
  await page.getByLabel("Link").last().fill("/c/women/sale");
  const input = field.locator("input[type=file]");
  await input.setInputFiles({
    name: "notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("no video"),
  });
  await expect(field.getByRole("alert")).toContainText("not an MP4 or MOV");
  await field.getByRole("button", { name: "Choose another file" }).click();
  // 3.7 MB: two pieces, and the stub loses the second one once.
  await input.setInputFiles({
    name: "film.mov",
    mimeType: "video/quicktime",
    buffer: await readFile("public/video/home-hero-1-tall.av1.mp4"),
  });
  await expect(field.getByText(/Preparing the video/)).toBeVisible({
    timeout: 20_000,
  });
  await expectNoAxe(page);
  await saveChanges(page);
  await expect(page.getByText(/Describe the video in 1 to 200/)).toBeVisible();
  await field.getByLabel("What the video shows").fill("A model in white");
  await expect(field.getByText("On computers")).toBeVisible({
    timeout: 12_000,
  });
  await expectNoAxe(page);
  await saveChanges(page);
  await expectSaved(page);

  await expect(async () => {
    await page.goto(REAL_URL);
    const banner = page.getByRole("link", { name: "A model in white" });
    await expect(banner).toHaveAttribute("href", "/c/women/sale", {
      timeout: 1_000,
    });
  }).toPass({ timeout: 15_000 });
  const link = page.getByRole("link", { name: "A model in white" });
  const box = page.locator("main div").filter({ has: link }).last();
  await box.scrollIntoViewIfNeeded();
  const video = box.locator("video[data-shown]");
  await expect(video).toBeVisible({ timeout: 15_000 });
  expect(
    await video.evaluate((el: HTMLVideoElement) => el.currentSrc),
  ).toContain("/media/video/wide");
  await box.getByRole("button", { name: "Pause video" }).click();
  await expect(page).toHaveURL(`${REAL_URL}/`);
  await expect(video).toHaveJSProperty("paused", true);
  await link.click({ position: { x: 200, y: 100 } });
  await expect(page).toHaveURL(/\/c\/women\/sale/);

  // Without it again, for the tests after this one.
  await openReady(page, REAL_URL, "/content/home");
  await page
    .getByRole("button", { name: "Remove Banner without text" })
    .click();
  await saveChanges(page);
  await expectSaved(page);
});
