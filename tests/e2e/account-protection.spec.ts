import { expect, test } from "@playwright/test";

import { signInToAccount } from "../helpers/account-e2e";

// Route protection and refresh before render (plan 14 §4, D-234), the 403 page (D-087).
test.describe("account protection", () => {
  test("signed out (no JS involved) → 307 to login with returnTo", async ({
    request,
  }) => {
    const res = await request.get("/account?tab=1", { maxRedirects: 0 });
    expect(res.status()).toBe(307);
    expect(res.headers().location).toBe("/login?returnTo=%2Faccount%3Ftab%3D1");
  });

  test("access token gone, session still alive → renewed before the page renders", async ({
    page,
    context,
  }) => {
    await signInToAccount(page, context);
    const cookies = await context.cookies();
    await context.clearCookies({ name: "at" });
    expect(cookies.some((c) => c.name === "rt")).toBe(true);
    const visited: string[] = [];
    page.on(
      "request",
      (r) => r.isNavigationRequest() && visited.push(new URL(r.url()).pathname),
    );
    await page.goto("/account");
    await expect(
      page.getByRole("heading", { name: "My account" }),
    ).toBeVisible();
    expect(visited).toContain("/api/auth/refresh");
    expect((await context.cookies()).some((c) => c.name === "at")).toBe(true);
  });

  test("/forbidden answers 403 with our page", async ({ page, request }) => {
    const res = await request.get("/forbidden");
    expect(res.status()).toBe(403);
    expect(await res.text()).toContain(
      "You don&#x27;t have access to this page",
    );
    await page.goto("/forbidden");
    await page.getByRole("link", { name: "Go to home" }).click();
    await page.waitForURL((url) => url.pathname === "/");
  });
});
