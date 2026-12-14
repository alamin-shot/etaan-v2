import { expect, test } from "@playwright/test";

// M1 review: tab rows never show a scrollbar or overflow vertically; the accordion animates
// (300 ms, ease-out token) and is instant with reduced motion.
const WIDTHS = [360, 1280];

for (const locale of ["en", "bn"]) {
  for (const width of WIDTHS) {
    test(`tab rows have no scrollbar or vertical overflow (${locale}, ${width}px)`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${locale}/dev/ui`, { waitUntil: "networkidle" });
      const lists = page.locator('[data-preview="tabs"] [role="tablist"]');
      await expect(lists).toHaveCount(4); // 2 variants × light and dark panels
      await lists.first().locator('[role="tab"]').first().focus();
      await page.keyboard.press("ArrowRight");

      const rows = await lists.evaluateAll((els) =>
        els
          .filter((el): el is HTMLElement => el instanceof HTMLElement)
          .map((el) => ({
            vertical: el.scrollHeight - el.clientHeight,
            hBar: el.offsetHeight - el.clientHeight,
            vBar: el.offsetWidth - el.clientWidth,
            overflowY: getComputedStyle(el).overflowY,
            fits: el.scrollWidth <= el.clientWidth,
          })),
      );
      for (const row of rows) {
        expect(row.vertical).toBe(0);
        expect(row.hBar).toBe(0);
        expect(row.vBar).toBe(0);
        expect(row.overflowY).toBe("hidden");
        if (width >= 1280) expect(row.fits).toBe(true);
      }
    });
  }
}

const detailsTransition = (el: Element) =>
  getComputedStyle(el, "::details-content").transitionDuration;

test("accordion animates open and close over 300 ms", async ({ page }) => {
  await page.goto("/en/dev/ui", { waitUntil: "networkidle" });
  const details = page.locator('[data-preview="accordion"] details').nth(1);
  expect(await details.evaluate(detailsTransition)).toContain("0.3s");
  await details.locator("summary").click();
  await expect(details).toHaveAttribute("open", "");
  await details.locator("summary").click();
  await expect(details).not.toHaveAttribute("open", "");
});

test("accordion is instant with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/dev/ui", { waitUntil: "networkidle" });
  const details = page.locator('[data-preview="accordion"] details').first();
  expect(await details.evaluate(detailsTransition)).toBe("0s");
});
