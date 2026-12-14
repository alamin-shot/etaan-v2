import { expect, test } from "@playwright/test";

// No component may make the page wider than a 360 px phone (the browser would zoom the page out).
test.use({ viewport: { width: 360, height: 760 }, isMobile: true });

for (const locale of ["en", "bn"]) {
  test(`no sideways page overflow at 360 px (${locale})`, async ({ page }) => {
    await page.goto(`/${locale}/dev/ui`, { waitUntil: "networkidle" });
    const size = await page.evaluate(() => ({
      layout: window.innerWidth,
      scroll: document.documentElement.scrollWidth,
    }));
    expect(size.layout).toBe(360);
    expect(size.scroll).toBeLessThanOrEqual(360);
  });
}

test("pagination shows the compact list on phones", async ({ page }) => {
  await page.goto("/en/dev/ui", { waitUntil: "networkidle" });
  const nav = page.locator('[data-preview="pagination"] nav').first();
  await expect(nav.getByRole("link", { name: "Page 4" })).toBeHidden();
  await expect(nav.getByRole("link", { name: "Page 5" })).toBeVisible();
  const box = (await nav.boundingBox())!;
  expect(box.width).toBeLessThanOrEqual(328);
});
