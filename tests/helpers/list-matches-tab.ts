import { expect, type Locator, type Page } from "@playwright/test";

// The list has as many rows as its tab says, "On the way (54)". Both are read together: another test
// may change an order meanwhile.
export const listMatchesTab = (page: Page, tab: Locator) =>
  expect(async () => {
    const count = /\((\d+)\)/.exec((await tab.textContent()) ?? "")?.[1];
    await expect(page.getByText(new RegExp(` of ${count}$`))).toBeVisible({
      timeout: 1_000,
    });
  }).toPass();
