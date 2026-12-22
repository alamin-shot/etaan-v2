import { expect, test } from "@playwright/test";

import { expectAccessible } from "../helpers/checkout-e2e";

// The shop as it launches: no customer sign-in, "Coming soon" instead (D-293). Runs on next dev,
// the only test server with CUSTOMER_SIGN_IN off. Staff can still sign in.
test("customers read Coming soon; staff sign-in stays @dev-only", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.goto("/login");
  await expect(
    page.getByRole("heading", { level: 1, name: "Coming soon" }),
  ).toBeVisible();
  const main = page.getByRole("main");
  await expect(
    main.getByRole("link", { name: "Track your order" }),
  ).toHaveAttribute("href", "/track");
  await expect(page.getByRole("button", { name: "Send code" })).toHaveCount(0);
  await expectAccessible(page);

  await page.goto("/account");
  await expect(page).toHaveURL(/\/login\?returnTo=%2Faccount/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Coming soon" }),
  ).toBeVisible();

  await page.goto("/admin/login");
  await expect(page.locator('input[type="password"]')).toBeVisible();
});
