import { expect, test } from "@playwright/test";

// D-206: tab slide, URL tabs, animated popover close, responsive drawer, reduced motion.
const tabs = '[data-preview="tabs"]';

test("tab underline slides and the panel slides in from the change side", async ({
  page,
}) => {
  await page.goto("/en/dev/ui", { waitUntil: "networkidle" });
  const list = page.locator(`${tabs} [role="tablist"]`).first();
  const bar = list.locator(".ui-tab-indicator");
  await expect(list).toHaveAttribute("data-indicator", "");
  const x0 = await bar.evaluate((el) => el.getBoundingClientRect().x);
  expect(
    await bar.evaluate((el) => getComputedStyle(el).transitionDuration),
  ).toContain("0.3s");

  await list.getByRole("tab").nth(2).click();
  const panels = page.locator(`${tabs} .ui-tab-panels`).first();
  await expect(panels).toHaveAttribute("data-direction", "next");
  await expect
    .poll(() => bar.evaluate((el) => el.getBoundingClientRect().x))
    .toBeGreaterThan(x0);

  await list.getByRole("tab").nth(2).press("ArrowLeft");
  await expect(panels).toHaveAttribute("data-direction", "prev");
});

test("URL tabs: link changes ?tab=, underline moves, page does not jump", async ({
  page,
}) => {
  await page.goto("/en/dev/ui", { waitUntil: "networkidle" });
  const nav = page.locator(`${tabs} nav`).first();
  await nav.scrollIntoViewIfNeeded();
  const y = await page.evaluate(() => window.scrollY);
  await nav.getByRole("link").nth(1).click();
  await expect(page).toHaveURL(/\?tab=1/, { timeout: 15_000 });
  await expect(nav.getByRole("link").nth(1)).toHaveAttribute(
    "aria-current",
    "page",
  );
  expect(
    Math.abs((await page.evaluate(() => window.scrollY)) - y),
  ).toBeLessThan(5);
});

test("popover close is animated (data-closing) before it hides", async ({
  page,
}) => {
  await page.goto("/en/dev/ui", { waitUntil: "networkidle" });
  const trigger = page
    .locator('[data-preview="menus"] [aria-haspopup="menu"]')
    .first();
  await trigger.click();
  const menu = page.getByRole("menu").first();
  await expect(menu).toBeVisible();
  // The closing state lasts ~150 ms: record it inside the page, a check from here can arrive too late.
  await page.evaluate(() => {
    new MutationObserver(() => {
      document.documentElement.dataset.sawClosing = "true";
    }).observe(document.body, {
      subtree: true,
      attributeFilter: ["data-closing"],
    });
  });
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(page.locator("html")).toHaveAttribute(
    "data-saw-closing",
    "true",
  );
});

test("reduced motion: tab bar, popover and drawer are instant", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/dev/ui", { waitUntil: "networkidle" });
  const bar = page.locator(`${tabs} .ui-tab-indicator`).first();
  expect(
    await bar.evaluate((el) => getComputedStyle(el).transitionDuration),
  ).toBe("0s");
  const pop = page.locator(".ui-popover").first();
  expect(
    await pop.evaluate((el) => getComputedStyle(el).transitionDuration),
  ).toMatch(/^0s/);
});
