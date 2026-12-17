import { expect, test, type Page } from "@playwright/test";

// Google/Facebook sign-in through the demo provider page (D-243), end to end.
const openOtherWays = async (page: Page, path = "/login") => {
  await page.goto(path);
  await page.getByText("Other ways to sign in").click();
};
const notice = (page: Page) =>
  page.getByRole("alert").filter({ hasText: /Google|Facebook/ });

test.describe("Google and Facebook sign-in", () => {
  test("the buttons are plain links in the first HTML", async ({ request }) => {
    const html = await (await request.get("/login")).text();
    expect(html).toContain('href="/api/auth/oauth/google/start"');
    expect(html).toContain('href="/api/auth/oauth/facebook/start"');
  });

  test("Google, verified email → back to returnTo, signed in", async ({
    page,
  }) => {
    await openOtherWays(page, "/login?returnTo=%2Fc%2Fwomen");
    await page.getByRole("link", { name: "Continue with Google" }).click();
    await expect(
      page.getByRole("heading", { name: "Demo sign-in (Google)" }),
    ).toBeVisible();
    await page
      .getByRole("link", { name: "Continue as a verified email" })
      .click();
    await page.waitForURL("**/c/women");
    await expect(
      page.getByRole("banner").getByRole("link", { name: "Account" }),
    ).toHaveAttribute("href", "/account");
  });

  test("refusals show their notice; Cancel shows none", async ({ page }) => {
    await openOtherWays(page);
    await page.getByRole("link", { name: "Continue with Facebook" }).click();
    await page.getByRole("link", { name: "Continue with no email" }).click();
    await expect(notice(page)).toHaveText(
      "Your Facebook account has no email. Use your phone number or email instead.",
    );
    await openOtherWays(page);
    await page.getByRole("link", { name: "Continue with Google" }).click();
    await page
      .getByRole("link", { name: "Continue as an unverified email" })
      .click();
    await expect(notice(page)).toHaveText(
      "Your Google email isn't verified, so we can't use it to sign you in. Use your phone or email instead.",
    );
    await openOtherWays(page);
    await page.getByRole("link", { name: "Continue with Google" }).click();
    await page.getByRole("link", { name: "Cancel" }).click();
    await page.waitForURL((url) => url.pathname === "/login" && !url.search);
    await expect(notice(page)).toHaveCount(0);
  });

  test("a forged callback (wrong state) is refused with the general notice", async ({
    page,
  }) => {
    await openOtherWays(page);
    await page.getByRole("link", { name: "Continue with Google" }).click();
    const link = page.getByRole("link", {
      name: "Continue as a verified email",
    });
    const href = new URL((await link.getAttribute("href")) ?? "");
    href.searchParams.set("state", "x".repeat(43));
    await page.goto(href.toString());
    await expect(notice(page)).toHaveText(
      "We couldn't sign you in with Google. Please try again or use your phone or email.",
    );
  });
});
