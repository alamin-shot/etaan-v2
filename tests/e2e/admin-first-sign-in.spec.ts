import { expect, test } from "@playwright/test";

import { REAL_URL } from "../helpers/e2e-servers";

// A colleague's first sign-in (D-329): QR code, then the code page. The key stays off the address.
test("a first sign-in shows the QR code before asking for the code", async ({
  page,
}) => {
  await page.goto(`${REAL_URL}/admin/login`);
  await page.getByLabel("Work email").fill("new@staff.test");
  await page
    .getByRole("textbox", { name: "Password", exact: true })
    .fill("Staff-demo-2026");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(
    page.getByRole("img", { name: "QR code for your authenticator app" }),
  ).toBeVisible();
  await expect(page.getByText("JBSWY3DPEHPK3PXP")).toBeVisible();
  await page.getByRole("button", { name: "I've added it" }).click();
  await page.waitForURL(/login\/2fa/);
  expect(page.url()).not.toContain("JBSWY3DPEHPK3PXP");
  await page.getByLabel("6-digit code").fill("123456");
  await page.getByRole("button", { name: "Verify" }).click();
  await page.waitForURL((url) => !url.pathname.includes("login"));
});
