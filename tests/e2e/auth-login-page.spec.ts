import { expect, test } from "@playwright/test";

// The login page itself (D-236, D-240, D-241): checks, notice, terms line, removed pages.
test.describe("login page", () => {
  test("wrong number or email formats are explained; phone is the default", async ({
    page,
  }) => {
    await page.goto("/login");
    await expect(
      page.getByRole("tab", { name: "Phone (SMS)" }),
    ).toHaveAttribute("aria-selected", "true");
    await page.getByLabel("Mobile number").fill("0123");
    await page.getByRole("button", { name: "Send code" }).click();
    await expect(
      page.getByText("Enter a Bangladesh mobile number, like 01712345678."),
    ).toBeVisible();
    await page.getByRole("tab", { name: "Email" }).click();
    await page
      .getByRole("tabpanel")
      .getByLabel("Email address")
      .fill("not-an-email");
    await page.getByRole("button", { name: "Send code" }).click();
    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  });

  test("terms line links both policies; no password field anywhere", async ({
    page,
  }) => {
    await page.goto("/login");
    const line = page.getByText(/By continuing, you agree to our/);
    await expect(line.getByRole("link", { name: "Terms" })).toHaveAttribute(
      "href",
      "/terms",
    );
    await expect(
      line.getByRole("link", { name: "Privacy Policy" }),
    ).toHaveAttribute("href", "/privacy");
    await expect(page.locator('input[type="password"]')).toHaveCount(0);
  });

  // The whole dictionary travels with the page, so look for the notice element itself.
  test("notice: only reason=expired, in the first HTML", async ({
    request,
  }) => {
    const shown = async (reason: string) => {
      const html = await (await request.get(`/login?reason=${reason}`)).text();
      return [...html.matchAll(/<p role="status"[^>]*>([^<]*)</g)]
        .map((match) => match[1] ?? "")
        .join("|");
    };
    const text = "You were signed out to keep your account safe.";
    expect(await shown("expired")).toContain(text);
    for (const other of ["password-reset", "email-confirmed", "hacked"])
      expect(await shown(other)).not.toContain(text);
  });

  test("/register → 308 to /login with returnTo; old password pages are gone", async ({
    request,
  }) => {
    const res = await request.get("/register?returnTo=%2Fcart", {
      maxRedirects: 0,
    });
    expect(res.status()).toBe(308);
    expect(res.headers().location).toBe("/login?returnTo=%2Fcart");
    for (const path of ["/forgot-password", "/reset-password", "/verify-email"])
      expect((await request.get(path)).status()).toBe(404);
  });
});
