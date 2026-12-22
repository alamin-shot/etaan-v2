import { expect, test } from "@playwright/test";

import { adminUrl } from "../helpers/admin-e2e";

// A form sent before the page's scripts are ready must not put what was typed into the address bar
// (found in Safari's engine, L12). Here the script files never arrive.
test.beforeEach(({ page }) =>
  page.route(/\/_next\/static\/.*\.js/, (route) => route.abort()),
);

test("customer and staff sign-in leak nothing into the URL", async ({
  page,
  baseURL,
}) => {
  await page.goto("/login");
  await page.getByLabel("Mobile number").fill("01712345678");
  await page.getByRole("button", { name: "Send code" }).click();
  expect(page.url()).toBe(`${baseURL}/login`);

  await page.goto(adminUrl(baseURL, "/login"));
  const address = page.url();
  await page.getByLabel("Work email").fill("owner@staff.test");
  const password = page.getByRole("textbox", { name: "Password", exact: true });
  await password.fill("not-a-real-password");
  await password.press("Enter");
  expect(page.url()).toBe(address);
});

test("search still works without them", async ({ page }) => {
  await page.goto("/search?q=shirt");
  const field = page.getByRole("main").getByRole("textbox");
  await field.fill("polo");
  await field.press("Enter");
  await expect(page).toHaveURL(/\/search\?q=polo/);
});
