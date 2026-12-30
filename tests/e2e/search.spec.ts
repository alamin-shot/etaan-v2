import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

import { animationsSettled } from "../helpers/animations";
import { openPage } from "../helpers/open-page";
import { asksFor, onServerCall } from "../helpers/server-calls-e2e";

// Header search dialog with suggestions and the results page (D-140, D-174, D-217).
const dialog = (page: Page) => page.locator("dialog[data-search]");
// Next.js keeps the last page hidden in the document: only visible cards count.
const cards = "main ul li a[href*='/p/']:visible";

async function openSearch(page: Page, path = "/") {
  await openPage(page, path);
  await page.locator("header a[href$='/search']:visible").click();
  await expect(dialog(page)).toBeVisible();
  await animationsSettled(dialog(page));
}

for (const width of [390, 1280]) {
  test(`suggestions while typing, accessible, Esc returns focus (${width} px)`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await openSearch(page);
    await expect(dialog(page).getByRole("textbox")).toBeFocused();
    await page.keyboard.type("shirt");
    await expect(
      dialog(page).getByRole("link", { name: "Men / Shirts" }),
    ).toBeVisible();
    await expect(dialog(page).locator("a[href*='/p/']")).toHaveCount(6);
    await expect(
      dialog(page).getByRole("button", { name: "Close" }),
    ).toBeInViewport({ ratio: 1 });
    const axe = new AxeBuilder({ page }).include("dialog[data-search]");
    expect((await axe.analyze()).violations).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(dialog(page)).toBeHidden();
    await expect(
      page.locator("header a[href$='/search']:visible"),
    ).toBeFocused();
  });
}

test("a slow older answer never replaces a newer one", async ({ page }) => {
  await onServerCall(page, /suggest\?.*q=jea(&|$)/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue().catch(() => undefined);
  });
  await openSearch(page);
  const field = dialog(page).getByRole("textbox");
  const slow = page.waitForRequest((request) =>
    asksFor(request, /suggest\?.*q=jea(&|$)/),
  );
  await field.fill("jea");
  await slow;
  await field.fill("polo");
  const first = dialog(page).locator("a[href*='/p/']").first();
  await expect(first).toContainText(/polo/i);
  await page.waitForTimeout(1700); // past the slow answer
  await expect(first).toContainText(/polo/i);
});

test("Enter opens the results; filter, refresh and back keep the search", async ({
  page,
}) => {
  await openSearch(page);
  await page.keyboard.type("shirt");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/search\?q=shirt$/);
  await expect(dialog(page)).toBeHidden();
  await expect(page.getByRole("heading", { name: /“shirt”/ })).toBeVisible();
  await expect(page.locator(cards)).toHaveCount(24);
  await page.getByRole("button", { name: "Load more" }).click();
  await expect(page).toHaveURL(/q=shirt&page=2/);
  await expect.poll(() => page.locator(cards).count()).toBeGreaterThan(24);
  await page.reload();
  await expect.poll(() => page.locator(cards).count()).toBeGreaterThan(24);
  await expect(page.locator("main").getByRole("textbox")).toHaveValue("shirt");
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
});

test("no match, no text and filtered-out results each say so; noindex", async ({
  page,
}) => {
  await page.goto("/search?q=xqzvw");
  await expect(page.getByText("Nothing found for “xqzvw”")).toBeVisible();
  await expect(page.locator("head meta[name=robots]")).toHaveAttribute(
    "content",
    /noindex/,
  );
  await page.goto("/search");
  await expect(page.getByText("What are you looking for?")).toBeVisible();
  await page.goto("/search?q=jeans&price=1-2");
  await expect(page.getByRole("link", { name: "remove all" })).toHaveAttribute(
    "href",
    "/search?q=jeans",
  );
});
