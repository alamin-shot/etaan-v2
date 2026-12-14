import { expect, test } from "@playwright/test";

// Header hide-on-scroll (teach-back §17.2), no layout shift, skip link, locale switch, 360 px width.
// Real pages on the production build: next dev compiles on demand and stalls under parallel load.
const PAGE = "/en/c/men/topwear";

test("header hides on scroll down, returns on scroll up, without layout shift", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 500 });
  await page.goto(PAGE, { waitUntil: "networkidle" });
  // Sum of unexpected layout shifts, kept on <html data-cls> for the test to read.
  await page.evaluate(() => {
    const root = document.documentElement;
    root.dataset.cls = "0";
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!("hadRecentInput" in entry) || entry.hadRecentInput) continue;
        if ("value" in entry && typeof entry.value === "number") {
          root.dataset.cls = String(Number(root.dataset.cls) + entry.value);
        }
      }
    }).observe({ type: "layout-shift" });
  });
  const header = page.locator("header.sticky");
  await page.mouse.wheel(0, 1200);
  await expect(header).toHaveAttribute("data-hidden");
  await page.mouse.wheel(0, -300);
  await expect(header).not.toHaveAttribute("data-hidden");
  const cls = await page.locator("html").getAttribute("data-cls");
  expect(Number(cls)).toBeLessThan(0.01);
});

test("skip link is first and moves focus to main", async ({ page }) => {
  await page.goto("/en", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main")).toBeFocused();
});

test("locale switch keeps path and query", async ({ page }) => {
  await page.goto(`${PAGE}?sort=price_asc`, { waitUntil: "networkidle" });
  const link = page.locator("footer").getByRole("link", { name: "বাংলা" });
  await expect(link).toHaveAttribute(
    "href",
    "/bn/c/men/topwear?sort=price_asc",
  );
  await link.click();
  await expect(page).toHaveURL(/\/bn\/c\/men\/topwear\?sort=price_asc$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "bn");
});

for (const locale of ["en", "bn"]) {
  test(`no sideways overflow at 360 px (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(`/${locale}`, { waitUntil: "networkidle" });
    const width = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(width).toBeLessThanOrEqual(360);
  });
}
