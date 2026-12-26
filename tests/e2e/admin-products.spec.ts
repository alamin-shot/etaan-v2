import { readFileSync } from "node:fs";

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";

// Products list (A2 batch 3). Bulk saves are unit-tested (e2e shares the mock store with the shop).
test.describe("admin products list", () => {
  test("filters and sort live in the URL; rows, summary and pages render on the server", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page, "catalog@staff.test");
    await page.goto(adminUrl(baseURL, "/products"));
    await expect(
      page.getByRole("heading", { level: 1, name: "Products" }),
    ).toBeVisible();
    await expect(page.getByText(/^Showing 1–50 of \d+$/)).toBeVisible();
    await expect(
      page.getByRole("navigation", { name: "Pagination" }),
    ).toBeVisible();
    const search = page.getByRole("searchbox", { name: "Search name or slug" });
    await search.fill("oxford");
    await expect(page).toHaveURL(/\?q=oxford/);
    await expect(page.getByRole("table")).toContainText("Oxford shirt");
    await page.getByRole("button", { name: "Sort by Price" }).click();
    await expect(page).toHaveURL(/sort=price/);
    await page.reload();
    await expect(search).toHaveValue("oxford");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test("density is remembered; ticking rows shows the bulk bar and a cancellable confirm", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page, "catalog@staff.test");
    await page.goto(adminUrl(baseURL, "/products"));
    await page.getByRole("button", { name: "Compact" }).click();
    await expect(page.getByRole("button", { name: "Compact" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await page.reload();
    await expect(page.getByRole("button", { name: "Compact" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    // The box is visually hidden behind its label: tick it as a keyboard user does.
    await page
      .getByRole("checkbox", { name: "Select all on this page" })
      .focus();
    await page.keyboard.press("Space");
    const bar = page.getByRole("region", { name: "Bulk actions" });
    await expect(bar.getByText("50 selected")).toBeVisible();
    await expect(
      bar.getByRole("link", { name: "Export selected" }),
    ).toHaveAttribute("href", /ids=/);
    await bar.getByRole("button", { name: "Archive" }).click();
    const dialog = page.getByRole("dialog", { name: "Archive 50 products?" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await bar.getByRole("button", { name: "Clear selection" }).click();
    await expect(bar).toBeHidden();
  });

  test("Export CSV downloads the filtered list; a viewer sees no export or bulk actions", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page, "catalog@staff.test");
    await page.goto(adminUrl(baseURL, "/products?status=active"));
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("link", { name: "Export CSV" }).click(),
    ]);
    expect(download.suggestedFilename()).toMatch(
      /^products-\d{4}-\d{2}-\d{2}\.csv$/,
    );
    const text = readFileSync(await download.path(), "utf8");
    expect(text).toContain("id,slug,name,status");
    await page.context().clearCookies();
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page, "viewer@staff.test");
    await page.goto(adminUrl(baseURL, "/products"));
    await expect(page.getByRole("link", { name: "Export CSV" })).toHaveCount(0);
    await expect(
      page.getByRole("checkbox", { name: "Select all on this page" }),
    ).toHaveCount(0);
  });
});
