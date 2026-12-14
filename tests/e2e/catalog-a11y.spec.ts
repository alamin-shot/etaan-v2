import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// axe on the shop pages in both languages and themes (§15.4).
const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const path of [
  "",
  "/c/men/topwear",
  "/c/sale",
  "/p/oxford-shirt",
  "/search?q=shirt",
  "/size-guide",
  "/faq",
  "/shipping",
]) {
  for (const locale of ["en", "bn"]) {
    for (const theme of ["light", "dark"]) {
      test(`${path || "home"} is accessible (${locale}, ${theme})`, async ({
        page,
      }) => {
        await page.addInitScript(
          (t) => localStorage.setItem("theme", t),
          theme,
        );
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto(`/${locale}${path}`, { waitUntil: "networkidle" });
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        const result = await new AxeBuilder({ page })
          .withTags(WCAG_TAGS)
          .include("main")
          .analyze();
        expect(result.violations).toEqual([]);
      });
    }
  }
}
