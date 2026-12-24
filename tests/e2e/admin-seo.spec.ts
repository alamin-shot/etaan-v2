import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";
import { openAs } from "../helpers/admin-editor-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";

// Page SEO (L4, D-278) on the isolated admin-data server: the status card, then a new home title
// reaches the shop's <title> (refreshed in the background, so it may take one more visit).
test.use({ baseURL: ADMIN_DATA_URL });

const axe = async (page: Page) =>
  (
    await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze()
  ).violations;
const homeTitle = async (page: Page, baseURL: string | undefined) => {
  const html = await (await page.request.get(`${baseURL}/`)).text();
  return /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? "";
};

test("status card, then the home page's search title reaches the shop", async ({
  page,
  baseURL,
}) => {
  await openAs(page, baseURL, "/seo");
  await expect(
    page.getByRole("heading", { level: 1, name: "SEO" }),
  ).toBeVisible();
  const card = page.getByRole("region", { name: "Sitemap and robots" });
  await expect(card).toContainText(/\d+ addresses in \d+ files/);
  await expect(
    card.getByRole("link", { name: "Open robots.txt" }),
  ).toHaveAttribute("href", "/robots.txt");
  await expect(
    page.getByRole("link", { name: "Edit search text for Shirts" }).first(),
  ).toHaveAttribute("href", /\/categories\/men\/shirts$/);
  expect(await axe(page)).toEqual([]);
  await page.goto(adminUrl(baseURL, "/seo?kind=page"));
  await expect(page.getByRole("row")).toHaveCount(10);

  await page.getByRole("link", { name: "Edit search text for Home" }).click();
  const title = page.getByRole("textbox", { name: "Search title" });
  await expect(title).toHaveAttribute(
    "placeholder",
    "Clothing for men, women and juniors",
  );
  await title.fill("Everyday clothing, delivered");
  // The home page's title has no " | Brand" in the shop, so the preview shows none either.
  const preview = page.getByRole("figure");
  await expect(preview).toContainText("Everyday clothing, delivered");
  await expect(preview).not.toContainText("| Brand");
  await expect(
    page.getByText("Leave empty to use the page's own title. 28/60"),
  ).toBeVisible();
  expect(await axe(page)).toEqual([]);
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Changes saved.")).toBeVisible();
  await expect(async () => {
    expect(await homeTitle(page, baseURL)).toBe("Everyday clothing, delivered");
  }).toPass({ timeout: 15_000 });

  await title.fill("");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Changes saved.")).toBeVisible();
  await expect(async () => {
    expect(await homeTitle(page, baseURL)).toBe(
      "Clothing for men, women and juniors",
    );
  }).toPass({ timeout: 15_000 });
});

test("a viewer sees the text but can't save", async ({ page, baseURL }) => {
  await page.goto(adminUrl(baseURL, "/"));
  await staffSignIn(page, "viewer@staff.test");
  await page.goto(adminUrl(baseURL, "/seo/pages/faq"));
  await expect(
    page.getByText("You can view this page's search text but not change it."),
  ).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Search title" }),
  ).toBeDisabled();
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCount(
    0,
  );
  await page.goto(adminUrl(baseURL, "/seo/pages/nowhere"));
  await expect(page.getByRole("heading", { level: 1 })).not.toHaveText("SEO");
});
