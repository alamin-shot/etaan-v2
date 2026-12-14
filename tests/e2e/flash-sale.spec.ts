import { expect, test } from "@playwright/test";

// Home flash-sale strip (D-034, D-219): server time, no layout shift while ticking, reduced motion.
const strip = "[data-flash-sale]";

test("countdown follows the server clock, not the visitor's", async ({
  page,
}) => {
  await page.route("**/api/time", (route) =>
    route.fulfill({ json: { data: { now: "2020-01-01T00:00:00Z" } } }),
  );
  await page.goto("/en");
  // Years left by the (faked) server time; by the visitor's clock it would be under 3 days.
  const days = page.locator(`${strip} ul[aria-hidden] li`).first();
  await expect(days).toHaveText(/^\d{3,}/);
});

test("ticks without moving anything and links to the sale", async ({
  page,
}) => {
  await page.goto("/en");
  const units = page.locator(`${strip} ul[aria-hidden] li`);
  await expect(units.first()).toHaveText(/^\d\d/);
  const box = () =>
    page.locator(strip).evaluate((el) =>
      [el, ...el.querySelectorAll("ul[aria-hidden] li")].map((node) => {
        const { width, height } = node.getBoundingClientRect();
        return `${width}x${height}`;
      }),
    );
  const before = await box();
  const seconds = await units.last().textContent();
  await expect(units.last()).not.toHaveText(seconds ?? "");
  expect(await box()).toEqual(before);
  await expect(
    page.locator(strip).getByRole("link", { name: "Shop the sale" }),
  ).toHaveAttribute("href", /\/en\/c\/sale$/);
});

test("a finished sale says so in the same space", async ({ page }) => {
  await page.route("**/api/time", (route) =>
    route.fulfill({ json: { data: { now: "2099-01-01T00:00:00Z" } } }),
  );
  await page.goto("/en");
  await expect(page.locator(strip)).toContainText("This sale has ended");
});

test("reduced motion hides the seconds", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  const units = page.locator(`${strip} ul[aria-hidden] li`);
  await expect(units.nth(2)).toBeVisible();
  await expect(units.nth(3)).toBeHidden();
});
