import { expect, test } from "@playwright/test";

// D-144: nothing may jump while a page loads, also when the content streams in after the shell.
const PAGES = [
  "/en",
  "/bn/c/men",
  "/en/c/men/topwear?page=2",
  "/en/p/oxford-shirt?colour=navy&size=M",
  "/en/c/sale",
  "/en/search?q=shirt",
  "/bn/size-guide",
  "/en/faq",
];

for (const width of [360, 1280]) {
  for (const path of PAGES) {
    test(`no layout shift: ${path} at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 740 });
      await page.addInitScript(() => {
        const shifts: string[] = [];
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if ("value" in entry) shifts.push(String(entry.value));
          }
          document.documentElement.dataset.shifts = shifts.join(" ");
        }).observe({ type: "layout-shift", buffered: true });
      });
      await page.goto(path, { waitUntil: "networkidle" });
      const shifts = await page.locator("html").getAttribute("data-shifts");
      const total = (shifts ?? "")
        .split(" ")
        .reduce((sum, value) => sum + Number(value), 0);
      expect(total).toBeLessThan(0.02);
    });
  }
}
