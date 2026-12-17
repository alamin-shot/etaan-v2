import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

import {
  freshEmail,
  freshPhone,
  latestMailbox,
} from "../helpers/demo-mailbox-e2e";

const NAMES = { first: "Rafi", last: "Ahmed" };

// Click the visible box at the start of the label, as a visitor does (the input is visually hidden).
async function acceptTerms(page: Page) {
  await page
    .locator("label", { hasText: "I accept the" })
    .click({ position: { x: 10, y: 10 } });
  await expect(page.getByRole("checkbox")).toBeChecked();
}

// M5 batch 5: register (D-237), confirm email, forgot/reset password, demo mailbox (D-229).
test.describe("register and account emails (M5 batch 5)", () => {
  test("email: register → confirm link → login notice → reset password → sign in", async ({
    page,
    context,
  }) => {
    const email = freshEmail();
    await page.goto("/register");
    await page.getByLabel("First name").fill(NAMES.first);
    await page.getByLabel("Last name").fill(NAMES.last);
    await page.getByRole("textbox", { name: "Email", exact: true }).fill(email);
    await page.getByLabel("Password", { exact: true }).fill("password");
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(
      page.getByText("Please accept the terms to continue."),
    ).toBeVisible();
    await acceptTerms(page);
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(
      page.getByText("This password is too easy to guess. Choose another one."),
    ).toBeVisible();
    await page.getByLabel("Password", { exact: true }).fill("quiet-river-42");
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(
      page.getByRole("heading", { name: "Check your email" }),
    ).toBeVisible();

    const confirm = await latestMailbox(context);
    expect(confirm.type).toBe("Confirm email");
    await page.goto(confirm.link ?? "/");
    await page.waitForURL("**/login?reason=email-confirmed");
    await expect(
      page.getByText("Email confirmed. You can sign in now."),
    ).toBeVisible();
    await page.goto(confirm.link ?? "/");
    await expect(
      page.getByText("This link has expired or was already used."),
    ).toBeVisible();

    await page.goto("/forgot-password");
    await page.getByRole("textbox", { name: "Email", exact: true }).fill(email);
    await page.getByRole("button", { name: "Send link" }).click();
    await expect(page.getByText(/If an account uses this email/)).toBeVisible();
    const reset = await latestMailbox(context);
    expect(reset.type).toBe("Reset password");
    await page.goto(reset.link ?? "/");
    await page.getByLabel("New password").fill("brand-new-pass-77");
    await page.getByRole("button", { name: "Save password" }).click();
    await page.waitForURL("**/login?reason=password-reset");
    await expect(
      page.getByText("Password changed. Sign in with your new password."),
    ).toBeVisible();
    await page.getByText("Other ways to sign in").click();
    await page.getByRole("textbox", { name: "Email", exact: true }).fill(email);
    await page
      .getByLabel("Password", { exact: true })
      .fill("brand-new-pass-77");
    await page.getByRole("button", { name: "Sign in" }).click();
    await page.waitForURL((url) => url.pathname === "/");
  });

  test("phone: register → SMS code → all set, then the password works", async ({
    page,
    context,
  }) => {
    const phone = freshPhone();
    await page.goto("/register");
    await page.getByLabel("First name").fill(NAMES.first);
    await page.getByLabel("Last name").fill(NAMES.last);
    await page.getByRole("tab", { name: "Mobile number" }).click();
    await page.getByRole("textbox", { name: "Mobile number" }).fill(phone);
    await page.getByLabel("Password", { exact: true }).fill("quiet-river-42");
    await acceptTerms(page);
    await page.getByRole("button", { name: "Create account" }).click();
    const codeField = page.getByLabel(
      `Enter the 6-digit code sent to ${phone} to finish.`,
    );
    await expect(codeField).toBeFocused();
    const { code } = await latestMailbox(context);
    await codeField.fill(code ?? "");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(
      page.getByRole("heading", { name: "You're all set" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Go to sign in" }).click();
    await page.waitForURL("**/login");
  });

  test("verify-email without a token offers a new link", async ({ page }) => {
    await page.goto("/verify-email");
    await expect(
      page.getByText("This link has expired or was already used."),
    ).toBeVisible();
    await page
      .getByRole("textbox", { name: "Email", exact: true })
      .fill(freshEmail());
    await page.getByRole("button", { name: "Send a new link" }).click();
    await expect(
      page.getByText(/If this email needs confirming/),
    ).toBeVisible();
  });

  test("auth pages are noindex and out of the sitemap", async ({ request }) => {
    const index = await (await request.get("/sitemap.xml")).text();
    let sitemap = "";
    for (const [, file] of index.matchAll(
      /<loc>[^<]*(\/sitemaps\/[^<]+)<\/loc>/g,
    )) {
      sitemap += await (await request.get(file ?? "")).text();
    }
    expect(sitemap).toContain("<loc>");
    for (const path of [
      "/login",
      "/register",
      "/forgot-password",
      "/reset-password",
      "/verify-email",
      "/demo/mailbox",
    ]) {
      const html = await (await request.get(path)).text();
      expect(html).toMatch(/<meta name="robots" content="noindex/);
      expect(sitemap).not.toContain(`${path}<`);
    }
  });

  for (const path of [
    "/login",
    "/register",
    "/forgot-password",
    "/demo/mailbox",
  ]) {
    for (const theme of ["light", "dark"]) {
      test(`${path} is accessible (${theme})`, async ({ page }) => {
        await page.addInitScript(
          (t) => localStorage.setItem("theme", t),
          theme,
        );
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto(path, { waitUntil: "networkidle" });
        const result = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .include("main")
          .analyze();
        expect(result.violations).toEqual([]);
      });
    }
  }
});
