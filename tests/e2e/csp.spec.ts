import { expect, test, type Page } from "@playwright/test";

import { openPage } from "../helpers/open-page";

// The storefront CSP (D-086) breaks nothing: no violation on real pages (Next scripts, the theme
// script, BotID's client on /login, images), and the theme script still runs before paint.
async function watchViolations(page: Page) {
  const seen: string[] = [];
  page.on("console", (message) => {
    if (/Content Security Policy/i.test(message.text()))
      seen.push(message.text());
  });
  await page.exposeFunction("reportCspViolation", (text: string) =>
    seen.push(text),
  );
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      const report = Reflect.get(window, "reportCspViolation");
      if (typeof report === "function") {
        report(
          `${event.violatedDirective} ${event.blockedURI} at ${event.sourceFile}:${event.lineNumber}`,
        );
      }
    });
  });
  return seen;
}

test.describe("content security policy", () => {
  test("header present; no violations on the main pages", async ({ page }) => {
    const seen = await watchViolations(page);
    const res = await page.goto("/");
    expect(res?.headers()["content-security-policy"]).toContain(
      "object-src 'none'",
    );
    for (const path of [
      "/",
      "/c/men",
      "/p/oxford-shirt",
      "/search?q=shirt",
      "/size-guide",
      "/login",
    ]) {
      await openPage(page, path);
      if (path === "/")
        await expect(page.locator("main video[data-shown]")).toBeVisible();
    }
    await page.getByLabel("Mobile number").fill("01712345678");
    await page.getByRole("button", { name: "Send code" }).click();
    await expect(page.getByText(/We sent a code to/)).toBeVisible();
    expect(seen).toEqual([]);
  });

  test("product images load under the policy", async ({ page }) => {
    await page.goto("/c/men");
    const image = page.locator("main img").first();
    await expect(image).toBeVisible();
    await expect
      .poll(() =>
        image.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
        ),
      )
      .toBe(true);
  });

  test("the theme script still runs before paint", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => localStorage.setItem("theme", "dark"));
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });
});
