import { expect, test } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";
import { staffCall } from "../helpers/server-calls-e2e";

// Roles (D-149) and logout across tabs (plan 16 §1).
test.describe("admin roles and logout", () => {
  test("Viewer: the audit log is 403, and /403 names the role with status 403", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page, "viewer@staff.test");
    expect((await staffCall(page, "GET", "/audit")).status).toBe(403);
    const forbidden = await page.goto(adminUrl(baseURL, "/403"));
    expect(forbidden?.status()).toBe(403);
    await expect(
      page.getByText("Your role (Viewer) can't open this page.", {
        exact: false,
      }),
    ).toBeVisible();
  });

  test("Log out in one tab signs out every tab", async ({
    page,
    context,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    const other = await context.newPage();
    await other.goto(adminUrl(baseURL, "/"));
    await expect(
      other.getByRole("heading", { level: 1, name: "Overview" }),
    ).toBeVisible();
    await page.getByRole("button", { name: /^Account menu for / }).click();
    await page
      .getByRole("dialog", { name: /^Account menu for / })
      .getByRole("button", { name: "Log out" })
      .click();
    await page.waitForURL(/\/login/);
    await other.waitForURL(/\/login/);
    await other.goto(adminUrl(baseURL, "/"));
    await expect(other).toHaveURL(/\/login$/);
  });
});
