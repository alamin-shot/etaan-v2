import { expect, test, type Page } from "@playwright/test";

import {
  freshEmail,
  freshPhone,
  latestMailbox,
} from "../helpers/demo-mailbox-e2e";

const accountLink = (page: Page) =>
  page.getByRole("banner").getByRole("link", { name: "Account" });

// Header account link (D-236) and the one passwordless sign-in, SMS or email (D-240).
test.describe("login", () => {
  test("the account icon: /login in the HTML, then with returnTo after load", async ({
    page,
    request,
  }) => {
    const html = await (await request.get("/c/men")).text();
    const anchor = html.match(/<a[^>]*aria-label="Account"[^>]*>/)?.[0] ?? "";
    expect(anchor).toContain('href="/login"');
    await page.goto("/c/men?sort=price_asc");
    await expect(accountLink(page)).toHaveAttribute(
      "href",
      "/login?returnTo=%2Fc%2Fmen%3Fsort%3Dprice_asc",
    );
  });

  test("SMS: number → code from the mailbox → back to returnTo, signed in", async ({
    page,
    context,
  }) => {
    await page.goto("/login?returnTo=%2Fc%2Fwomen");
    const phone = freshPhone();
    await page.getByLabel("Mobile number").fill(phone);
    await page.getByRole("button", { name: "Send code" }).click();
    await expect(page.getByText(`We sent a code to ${phone}.`)).toBeVisible();
    const codeField = page.getByLabel(
      `Enter the 6-digit code sent to ${phone}`,
    );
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
    await codeField.fill(code);
    await page.getByRole("button", { name: "Continue" }).click();
    await page.waitForURL("**/c/women");
    await expect(accountLink(page)).toHaveAttribute("href", "/account");
  });

  test("email: a new email gets an account with its code; Change email goes back", async ({
    page,
    context,
  }) => {
    await page.goto("/login");
    await page.getByRole("tab", { name: "Email" }).click();
    const email = freshEmail();
    await page.getByRole("tabpanel").getByLabel("Email address").fill(email);
    await page.getByRole("button", { name: "Send code" }).click();
    await expect(
      page.getByText(
        "Check your spam folder if it doesn't arrive in a minute.",
      ),
    ).toBeVisible();
    await page.getByRole("button", { name: "Change email" }).click();
    await expect(
      page.getByRole("tabpanel").getByLabel("Email address"),
    ).toBeFocused();
    await page.getByRole("button", { name: "Send code" }).click();
    const codeField = page.getByLabel(
      `Enter the 6-digit code sent to ${email}`,
    );
    await expect(codeField).toBeFocused();
    const { code, to } = await latestMailbox(context);
    expect(to).toBe(email);
    await codeField.fill(code);
    await page.getByRole("button", { name: "Continue" }).click();
    await page.waitForURL((url) => url.pathname === "/");
    await expect(accountLink(page)).toHaveAttribute("href", "/account");
  });
});
