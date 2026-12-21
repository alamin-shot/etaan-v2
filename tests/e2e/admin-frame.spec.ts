import { expect, test } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";

// The console frame (plan 20): sidebar, breadcrumb, phone menu, error pages' way back.
test.describe("admin frame", () => {
  test("the collapsed sidebar keeps its link names and is remembered", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    await page.getByRole("button", { name: "Collapse menu" }).click();
    await page.reload();
    await expect(
      page.getByRole("button", { name: "Expand menu" }),
    ).toHaveAttribute("aria-expanded", "false");
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    await nav.getByRole("link", { name: "Products" }).click();
    await expect(page).toHaveURL(adminUrl(baseURL, "/products"));
    await expect(nav.getByRole("link", { name: "Products" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("breadcrumb leads back; 403 and 404 lead to the admin, not the shop", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    await page.goto(adminUrl(baseURL, "/categories/new"));
    const trail = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(trail.getByText("New category")).toHaveAttribute(
      "aria-current",
      "page",
    );
    await trail.getByRole("link", { name: "Categories" }).click();
    await expect(page).toHaveURL(adminUrl(baseURL, "/categories"));
    for (const path of ["/403", "/no-such-page"]) {
      await page.goto(adminUrl(baseURL, path));
      await page.getByRole("link", { name: "Go to the overview" }).click();
      await expect(page).toHaveURL(adminUrl(baseURL, "/"));
    }
  });

  test("phone: the menu opens by keyboard, Esc returns focus, nothing overflows", async ({
    page,
    baseURL,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    const opener = page.getByRole("button", { name: "Open menu" });
    await opener.focus();
    await page.keyboard.press("Enter");
    const drawer = page.getByRole("dialog", { name: "Main navigation" });
    await expect(drawer.getByRole("link", { name: "Products" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(opener).toBeFocused();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("dialogs open in the middle of the screen", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    await page.keyboard.press("Control+K");
    const box = await page
      .getByRole("dialog", { name: "Search admin pages" })
      .boundingBox();
    const width = page.viewportSize()?.width ?? 0;
    expect(
      Math.abs((box?.x ?? 0) * 2 + (box?.width ?? 0) - width),
    ).toBeLessThan(20);
  });
});
