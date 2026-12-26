import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";
import { tab } from "../helpers/admin-editor-e2e";

// Products in the new design (plan 20 C): counts that open their lists, no sideways scroll on a
// phone, accessible in both themes.
const sideways = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

// axe calls everything inside a disabled fieldset unfocusable, but browsers disable only its form
// controls. So the read-only stock table is left out of that one rule; `scrollsByKeyboard` proves it.
const violations = async (page: Page) => {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  return result.violations.filter(
    ({ id, nodes }) =>
      id !== "scrollable-region-focusable" ||
      nodes.some(
        (node) => !node.html.includes('aria-labelledby="editor-stock"'),
      ),
  );
};

const scrollsByKeyboard = async (page: Page) => {
  const table = page.getByRole("group", { name: "Stock" });
  await table.focus();
  await expect(table).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(() => table.evaluate((element) => element.scrollLeft))
    .toBeGreaterThan(0);
};

test("a count opens exactly the list it counted; an empty list leads back", async ({
  page,
  baseURL,
}) => {
  await page.goto(adminUrl(baseURL, "/"));
  await staffSignIn(page, "viewer@staff.test");
  await page.goto(adminUrl(baseURL, "/products"));
  const main = page.getByRole("main");
  const out = main.getByRole("link", { name: /^Out of stock/ });
  const count = /(\d+)$/.exec((await out.textContent()) ?? "")?.[1];
  expect(Number(count)).toBeGreaterThan(0);
  await out.click();
  await expect(page).toHaveURL(/\?stock=out$/);
  await expect(out).toHaveAttribute("aria-current", "true");
  await expect(
    page.getByText(new RegExp(`^Showing 1–\\d+ of ${count}$`)),
  ).toBeVisible();
  await page.goto(adminUrl(baseURL, "/products?q=zzzz"));
  await expect(page.getByText("Nothing matches these filters.")).toBeVisible();
  await main.getByRole("link", { name: "Clear filters" }).click();
  await expect(page).toHaveURL(adminUrl(baseURL, "/products"));
});

for (const [theme, email] of [
  ["light", "catalog@staff.test"],
  ["dark", "content@staff.test"],
] as const) {
  test(`phone: list and editor fit and are accessible (${theme})`, async ({
    page,
    baseURL,
  }) => {
    await page.addInitScript(
      (t) => localStorage.setItem("admin-theme", t),
      theme,
    );
    await page.emulateMedia({ reducedMotion: "reduce" }); // axe reads final colours
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page, email);
    await page.goto(adminUrl(baseURL, "/products"));
    const cards = page.getByRole("region", { name: "Products" });
    await expect(cards.getByRole("listitem").first()).toBeVisible();
    await expect(page.getByRole("table")).toHaveCount(0);
    expect(await sideways(page)).toBeLessThanOrEqual(0);
    expect(await violations(page)).toEqual([]);
    await page.goto(adminUrl(baseURL, "/products/prd_008"));
    for (const name of ["Variants", "Photos"]) {
      await tab(page, name);
      await expect(page.getByRole("tab", { name })).toHaveAttribute(
        "aria-selected",
        "true",
      );
      expect(await sideways(page), name).toBeLessThanOrEqual(0);
      expect(await violations(page), name).toEqual([]);
      if (name === "Variants") await scrollsByKeyboard(page);
    }
  });
}
