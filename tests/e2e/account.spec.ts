import { expect, test } from "@playwright/test";

import { enterLatestCode, signInToAccount } from "../helpers/account-e2e";
import { freshEmail } from "../helpers/demo-mailbox-e2e";

// /account minimal (D-247): name, add a phone/email with a code, log out.
test.describe("account", () => {
  test("edit the name, add an email with its code, then log out", async ({
    page,
    context,
  }) => {
    const phone = await signInToAccount(page, context);
    await expect(
      page.getByText(
        "Complete your profile: add your name so we know what to call you.",
      ),
    ).toBeVisible();
    await expect(page.getByText(phone)).toBeVisible();

    await page.getByRole("button", { name: "Edit" }).click();
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByText("Enter your first name")).toBeVisible();
    await page.getByLabel("First name").fill("Rahim");
    await page.getByLabel("Last name").fill("Uddin");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.getByText("Your name is saved.")).toBeVisible();
    await expect(page.getByText("Rahim Uddin")).toBeVisible();
    await expect(
      page.getByText("Complete your profile", { exact: false }),
    ).toHaveCount(0);

    const email = freshEmail();
    await page.getByRole("button", { name: "Add email" }).click();
    await page.getByRole("main").getByLabel("Email address").fill(email);
    await page.getByRole("button", { name: "Send code" }).click();
    await expect(page.getByLabel("Keep me signed in")).toHaveCount(0);
    await enterLatestCode(
      page,
      context,
      `Enter the 6-digit code sent to ${email}`,
    );
    await expect(page.getByText("Email added.")).toBeVisible();
    await expect(page.getByText(email)).toBeVisible();

    await page.goto("/login");
    await page.waitForURL("**/account");
    await page.getByRole("button", { name: "Log out" }).click();
    await page.waitForURL((url) => url.pathname === "/");
    await page.goto("/account");
    await page.waitForURL("**/login?returnTo=%2Faccount");
  });

  test("an email another account has: the vague message, never merged", async ({
    page,
    context,
  }) => {
    await signInToAccount(page, context);
    await page.getByRole("button", { name: "Add email" }).click();
    await page
      .getByRole("main")
      .getByLabel("Email address")
      .fill("demo@example.com");
    await page.getByRole("button", { name: "Send code" }).click();
    await expect(
      page.getByText("We couldn't add this. Try a different number or email."),
    ).toBeVisible();
  });
});
