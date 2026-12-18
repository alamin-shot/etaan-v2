import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// The console shell (plan 16 §7): ⌘K, theme, idle logout (D-162), accessibility.
test.describe("admin shell", () => {
  test("Ctrl+K opens the palette; arrows and Enter open a page; Esc closes", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/?range=today"));
    await staffSignIn(page);
    await page.keyboard.press("Control+K");
    const input = page.getByRole("combobox", { name: "Search admin pages" });
    await expect(input).toBeFocused();
    await input.fill("over");
    await expect(
      page.getByRole("option", { name: "Overview" }),
    ).toHaveAttribute("aria-selected", "true");
    await input.press("ArrowDown");
    await input.press("Enter");
    await expect(page).toHaveURL(adminUrl(baseURL, "/"));
    await expect(input).toBeHidden();
    await page.keyboard.press("Control+K");
    await input.fill("zzz");
    await expect(page.getByText('No pages match "zzz".')).toBeVisible();
    await input.press("Escape");
    await expect(input).toBeHidden();
  });

  test("idle: a warning at 28 min, signed out at 30 min (reason idle)", async ({
    page,
    baseURL,
  }) => {
    await page.clock.install();
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    await page.clock.fastForward("28:01");
    const dialog = page.getByRole("dialog", { name: "Are you still there?" });
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Stay signed in" }).click();
    await expect(dialog).toBeHidden();
    await page.clock.fastForward("30:01");
    await page.waitForURL(/\/login\?.*reason=idle/);
    await expect(
      page.getByText("You were signed out after 30 minutes without activity."),
    ).toBeVisible();
  });

  test("a saved dark theme is on <html> before the page draws (no flash)", async ({
    page,
    baseURL,
  }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.goto(adminUrl(baseURL, "/login"), { waitUntil: "commit" });
    await page.waitForSelector("body");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  // Each run has its own account: the staff theme is saved per account, so two runs side by side
  // on one account would overwrite each other's choice.
  for (const [theme, email] of [
    ["light", "catalog@staff.test"],
    ["dark", "content@staff.test"],
  ] as const) {
    test(`sign-in and overview are accessible (${theme})`, async ({
      page,
      baseURL,
    }) => {
      await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
      await page.goto(adminUrl(baseURL, "/login"));
      expect(
        (await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze())
          .violations,
      ).toEqual([]);
      await page.goto(adminUrl(baseURL, "/"));
      await staffSignIn(page, email);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      expect(
        (await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze())
          .violations,
      ).toEqual([]);
    });
  }
});
