import { expect, type Page } from "@playwright/test";

import { adminUrl, staffSignIn } from "./admin-e2e";

// Shared steps for the staff order specs (L10–L11), on the isolated admin-data server.
export async function openOrdersAs(
  page: Page,
  baseURL: string | undefined,
  email: string,
  path = "/orders",
) {
  await page.goto(adminUrl(baseURL, "/"));
  await staffSignIn(page, email);
  await openReady(page, baseURL, path);
}

// Opens a page and waits until its scripts run, so the first click counts.
export async function openReady(
  page: Page,
  baseURL: string | undefined,
  path: string,
) {
  await page.goto(adminUrl(baseURL, path));
  await page.waitForLoadState("networkidle");
}

// Clicks a next-step button and waits until the order page shows the new status.
export async function takeStep(page: Page, button: string, status: string) {
  await page.getByRole("button", { name: button, exact: true }).click();
  await expectStatus(page, status);
}

export const expectStatus = (page: Page, status: string) =>
  expect(
    page
      .getByRole("list", { name: "Order progress" })
      .getByText(status, { exact: true }),
  ).toBeVisible();

// In the table, or in the cards on a phone: hidden ones don't count.
export const firstOrderLink = (page: Page) =>
  page
    .getByRole("main")
    .getByRole("link", { name: /^ET-\d{8}$/ })
    .first();
