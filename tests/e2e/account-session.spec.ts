import { expect, test } from "@playwright/test";

import { signInToAccount } from "../helpers/account-e2e";
import { onServerCall } from "../helpers/server-calls-e2e";

// D-248 #3 and #5: a live session on /login moves on; a logout in another tab clears private pages.
test.describe("account session", () => {
  test("/login with a live session: form never shown, then on to returnTo (or /account)", async ({
    page,
    context,
  }) => {
    await signInToAccount(page, context);
    await context.clearCookies({ name: "at" });
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    const stop = await onServerCall(page, "/auth/me", async (route) => {
      await held;
      await route.continue();
    });
    await page.goto("/login?returnTo=%2Fc%2Fmen");
    await expect(page.locator("html")).toHaveAttribute("data-session", "");
    // Hidden from the accessibility tree too, so it is found by its markup here.
    const sendCode = page.locator("[data-login-form] button[type=submit]");
    await expect(sendCode).toBeAttached();
    await expect(sendCode).toBeHidden();
    release();
    await page.waitForURL("**/c/men");

    await stop();
    await context.clearCookies({ name: "at" });
    await page.goto("/login");
    await page.waitForURL("**/account");
  });

  test("signed out (no session stamp): the form shows as usual", async ({
    page,
  }) => {
    await page.goto("/login");
    await expect(page.getByRole("button", { name: "Send code" })).toBeVisible();
  });

  test("logout in another tab: the private page clears and goes to login with returnTo", async ({
    page,
    context,
  }) => {
    await signInToAccount(page, context);
    await page.goto("/account?tab=1");
    await expect(page.getByRole("button", { name: "Log out" })).toBeVisible();
    const other = await context.newPage();
    await other.goto("/account");
    await other.getByRole("button", { name: "Log out" }).click();
    await page.waitForURL("**/login?returnTo=%2Faccount%3Ftab%3D1");
    await expect(page.getByRole("button", { name: "Log out" })).toHaveCount(0);
    await other.waitForURL((url) => url.pathname === "/");
  });
});
