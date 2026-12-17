import { expect, test } from "@playwright/test";

import {
  adminUrl,
  DEMO_PASSWORD,
  fillPassword,
  pageFetch,
  staffSignIn,
} from "../helpers/admin-e2e";

// Staff sign-in (plan 16 §1, §3): password + 2FA, returnTo, limits on codes, roles, logout.
test.describe("admin sign-in", () => {
  test("a page asks for sign-in, then comes back with its range; no CSP errors", async ({
    page,
    baseURL,
  }) => {
    const csp: string[] = [];
    page.on("console", (msg) => {
      if (/Content Security Policy/i.test(msg.text())) csp.push(msg.text());
    });
    await page.goto(adminUrl(baseURL, "/?range=30d"));
    await expect(page).toHaveURL(/\/login\?returnTo=%2F%3Frange%3D30d$/);
    await expect(page).toHaveTitle(/^Sign in · .+ Admin$/);
    await staffSignIn(page);
    await expect(page).toHaveURL(adminUrl(baseURL, "/?range=30d"));
    await expect(
      page.getByRole("button", { name: "Last 30 days" }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("img", { name: "Revenue" })).toBeVisible();
    expect(csp).toEqual([]);
  });

  test("the demo panel fills in a staff account (mocks only)", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/login"));
    await page.getByRole("button", { name: "Use Viewer" }).click();
    await expect(page.getByLabel("Work email")).toHaveValue(
      "viewer@staff.test",
    );
    await expect(
      page.getByRole("textbox", { name: "Password", exact: true }),
    ).toHaveValue(DEMO_PASSWORD);
  });

  test("a wrong password gets the one generic message", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/login"));
    await fillPassword(page, "owner@staff.test", "wrong-password");
    await expect(page.getByRole("main").getByRole("alert")).toHaveText(
      "Email or password is not correct.",
    );
  });

  test("5 wrong codes end the sign-in; a 6th try is refused", async ({
    page,
    baseURL,
  }) => {
    await page.goto(adminUrl(baseURL, "/login"));
    await fillPassword(page, "orders@staff.test");
    const code = page.getByLabel("6-digit code");
    for (let i = 1; i <= 4; i += 1) {
      await code.fill("000000");
      await page.getByRole("button", { name: "Verify" }).click();
      await expect(page.getByRole("main").getByRole("alert")).toHaveText(
        /That code isn't right/,
      );
    }
    await code.fill("000000");
    await page.getByRole("button", { name: "Verify" }).click();
    await expect(page.getByRole("main").getByRole("alert")).toHaveText(
      "Too many wrong codes. Sign in again.",
    );
    await expect(code).toHaveCount(0);
    const sixth = await pageFetch(page, "/api/admin/auth/verify-2fa", {
      method: "POST",
      body: JSON.stringify({ code: "000000" }),
    });
    expect(sixth.status).toBe(401);
    expect(JSON.parse(sixth.text).error.code).toBe("CHALLENGE_EXPIRED");
  });
});
