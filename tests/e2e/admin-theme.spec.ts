import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";
import { asksFor } from "../helpers/server-calls-e2e";

const html = (page: Page) => page.locator("html");
const themeButton = (page: Page, name: string) =>
  page.getByRole("group", { name: "Theme" }).getByRole("button", { name });

// The admin's own theme (D-273): dark by default, Light / Dark / System, never the shop's.
test.describe("admin theme", () => {
  test("starts dark; a saved choice is on <html> before the page draws", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/login"), { waitUntil: "commit" });
    await page.waitForSelector("body");
    await expect(html(page)).toHaveAttribute("data-theme", "dark");
    await page.evaluate(() => localStorage.setItem("admin-theme", "light"));
    await page.reload({ waitUntil: "commit" });
    await page.waitForSelector("body");
    await expect(html(page)).toHaveAttribute("data-theme", "light");
  });

  test("the shop and the admin keep separate themes", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/login"));
    await page.evaluate(() => localStorage.setItem("admin-theme", "dark"));
    await page.goto(new URL("/faq", baseURL).toString());
    await expect(html(page)).toHaveAttribute("data-theme", "light");
    await page.evaluate(() => localStorage.setItem("theme", "light"));
    await page.goto(adminUrl(baseURL, "/login"));
    await expect(html(page)).toHaveAttribute("data-theme", "dark");
  });

  // Its own account: the choice is saved per staff member.
  test("System follows the device live and is saved for the staff member", async ({
    page,
    baseURL,
    browser,
  }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page, "support@staff.test");
    const saved = page.waitForResponse((res) =>
      asksFor(res.request(), "/me/preferences"),
    );
    await themeButton(page, "System").click();
    expect((await saved).status()).toBe(200);
    await expect(themeButton(page, "System")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(html(page)).toHaveAttribute("data-theme", "light");
    await page.emulateMedia({ colorScheme: "dark" });
    await expect(html(page)).toHaveAttribute("data-theme", "dark");

    const other = await browser.newContext({
      colorScheme: "light",
      ignoreHTTPSErrors: true,
    });
    const device = await other.newPage();
    await device.goto(adminUrl(baseURL, "/"));
    await staffSignIn(device, "support@staff.test");
    await expect(html(device)).toHaveAttribute("data-theme", "light");
    await expect(themeButton(device, "System")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await other.close();
  });
});
