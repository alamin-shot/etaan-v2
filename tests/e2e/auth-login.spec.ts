import { expect, test } from "@playwright/test";

import { freshPhone, latestMailbox } from "../helpers/demo-mailbox-e2e";

// M5 batch 5: header account link (D-236), phone-first login (D-230), notices (D-236, D-237).
test.describe("login (M5 batch 5)", () => {
  test("the account icon: /login in the HTML, then with returnTo after load", async ({
    page,
    request,
  }) => {
    const html = await (await request.get("/c/men")).text();
    const anchor = html.match(/<a[^>]*aria-label="Account"[^>]*>/)?.[0] ?? "";
    expect(anchor).toContain('href="/login"');
    await page.goto("/c/men?sort=price_asc");
    const link = page
      .getByRole("banner")
      .getByRole("link", { name: "Account" });
    await expect(link).toHaveAttribute(
      "href",
      "/login?returnTo=%2Fc%2Fmen%3Fsort%3Dprice_asc",
    );
  });

  test("phone sign-in: number → code from the mailbox → back to returnTo, signed in", async ({
    page,
    context,
  }) => {
    await page.goto("/login?returnTo=%2Fc%2Fwomen");
    await page.getByLabel("Mobile number").fill(freshPhone());
    await page.getByRole("button", { name: "Send code" }).click();
    const codeField = page.getByLabel(/Enter the 6-digit code sent to 017/);
    await expect(codeField).toBeFocused();
    await expect(
      page.getByRole("button", { name: /Resend code in \d+s/ }),
    ).toBeDisabled();
    const { code, type } = await latestMailbox(context);
    expect(type).toBe("Sign-in code");
    await codeField.fill("000000");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(
      page.getByText("That code isn't right. Check it and try again."),
    ).toBeVisible();
    await codeField.fill(code ?? "");
    await page.getByRole("button", { name: "Continue" }).click();
    await page.waitForURL("**/c/women");
    await expect(
      page.getByRole("banner").getByRole("link", { name: "Account" }),
    ).toHaveAttribute("href", "/account");
  });

  test("a wrong number format is explained; Change number goes back", async ({
    page,
  }) => {
    await page.goto("/login");
    await page.getByLabel("Mobile number").fill("0123");
    await page.getByRole("button", { name: "Send code" }).click();
    await expect(
      page.getByText("Enter a Bangladesh mobile number, like 01712345678."),
    ).toBeVisible();
    await page.getByLabel("Mobile number").fill(freshPhone());
    await page.getByRole("button", { name: "Send code" }).click();
    await page.getByRole("button", { name: "Change number" }).click();
    await expect(page.getByLabel("Mobile number")).toBeFocused();
  });

  // The whole dictionary travels with the page, so look for the notice element itself.
  test("notices: only the listed reasons, in the first HTML", async ({
    request,
  }) => {
    const shown = (html: string) =>
      [...html.matchAll(/<p role="status"[^>]*>([^<]*)</g)]
        .map((match) => match[1] ?? "")
        .join("|");
    const notices = {
      expired: "You were signed out to keep your account safe.",
      "password-reset": "Password changed. Sign in with your new password.",
      "email-confirmed": "Email confirmed. You can sign in now.",
    };
    for (const [reason, text] of Object.entries(notices)) {
      const html = await (await request.get(`/login?reason=${reason}`)).text();
      expect(shown(html)).toContain(text);
    }
    const other = await (await request.get("/login?reason=hacked")).text();
    for (const text of Object.values(notices))
      expect(shown(other)).not.toContain(text);
  });

  test("email + password under Other ways: wrong details get one generic message", async ({
    page,
  }) => {
    await page.goto("/login");
    await page.getByText("Other ways to sign in").click();
    await page.getByLabel("Email", { exact: true }).fill("demo@example.com");
    await page.getByLabel("Password", { exact: true }).fill("wrong-password-1");
    await page.getByRole("button", { name: "Show password" }).click();
    await expect(page.getByLabel("Password", { exact: true })).toHaveAttribute(
      "type",
      "text",
    );
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(
      page.getByText("Email or password is incorrect."),
    ).toBeVisible();
    await page.getByLabel("Password", { exact: true }).fill("etaan-demo-2026");
    await page.getByRole("button", { name: "Sign in" }).click();
    await page.waitForURL((url) => url.pathname === "/");
  });
});
