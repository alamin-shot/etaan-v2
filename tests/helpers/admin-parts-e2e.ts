import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page } from "@playwright/test";

import { animationsSettled } from "./animations";
import { adminUrl, fillPassword } from "./admin-e2e";
import { openReady } from "./admin-orders-e2e";
import { REAL_URL } from "./e2e-servers";

// The admin's new parts (plan 24), on the server whose backend is the stub: signed in with the
// password alone (D-308), straight to the page.
export async function openPart(
  page: Page,
  path: string,
  role: "owner" | "support" = "owner",
) {
  await page.goto(adminUrl(REAL_URL, path));
  await fillPassword(page, `${role}@staff.test`);
  await page.waitForURL((url) => !url.pathname.startsWith("/admin/login"));
  await openReady(page, REAL_URL, path);
}

export async function expectNoAxe(page: Page) {
  // The title of the next page arrives a moment after its content.
  await expect(page).toHaveTitle(/./);
  // Half-faded text has less contrast than it ends up with.
  await animationsSettled(page.locator("body"));
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
    .analyze();
  expect(violations).toEqual([]);
}

export async function saveChanges(page: Page, button = "Save changes") {
  await page.getByRole("button", { name: button, exact: true }).click();
}

export const expectSaved = (page: Page) =>
  expect(shown(page.getByText("Changes saved."))).toBeVisible();

/** Presses the button of the open dialog, which has the same name as the one that opened it. */
export const confirm = (page: Page, button: string) =>
  page
    .getByRole("dialog")
    .getByRole("button", { name: button, exact: true })
    .click();

/** Next.js keeps the page before this one in the document, hidden. */
export const shown = (locator: Locator) => locator.filter({ visible: true });

/** Our checkbox is drawn over the real one: use the keyboard. */
export async function tick(checkbox: Locator) {
  await checkbox.focus();
  await checkbox.press("Space");
}
