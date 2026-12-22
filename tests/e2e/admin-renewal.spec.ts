import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";
import { asksFor } from "../helpers/server-calls-e2e";

const ACCESS = "__Secure-adm_at";

const hasAccess = async (page: Page) =>
  (await page.context().cookies()).some((cookie) => cookie.name === ACCESS);

// After 15 minutes the access cookie is gone (D-227). Staff must notice nothing: the next click
// or page renews it and they stay where they are (§12, D-301).
test.describe("staff session renewal", () => {
  test("a click after the access cookie expired saves and stays signed in", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    await page.goto(adminUrl(baseURL, "/products"));
    await page.context().clearCookies({ name: ACCESS });
    const saved = page.waitForResponse((response) =>
      asksFor(response.request(), /preferences/),
    );
    await page
      .getByRole("group", { name: "Theme" })
      .getByRole("button", { name: "Light" })
      .click();
    await saved;
    await expect.poll(() => hasAccess(page)).toBe(true);
    await expect(page).toHaveURL(adminUrl(baseURL, "/products"));
  });

  test("a page opened after the access cookie expired just opens", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/"));
    await staffSignIn(page);
    await page.context().clearCookies({ name: ACCESS });
    await page.goto(adminUrl(baseURL, "/products"));
    await expect(
      page.getByRole("heading", { level: 1, name: "Products" }),
    ).toBeVisible();
    expect(await hasAccess(page)).toBe(true);
  });
});
