import { expect, type BrowserContext, type Page } from "@playwright/test";

import { freshPhone, latestMailbox } from "./demo-mailbox-e2e";
import { live } from "./live";

// Signs a new phone-only customer in through /login (code from the demo mailbox) and lands on
// /account via returnTo (D-240, D-247). Returns the phone in local form.
export async function signInToAccount(page: Page, context: BrowserContext) {
  await page.goto("/account");
  await page.waitForURL("**/login?returnTo=%2Faccount");
  const phone = freshPhone();
  await page.getByLabel("Mobile number").fill(phone);
  await (await live(page.getByRole("button", { name: "Send code" }))).click();
  const codeField = page.getByLabel(`Enter the 6-digit code sent to ${phone}`);
  await expect(codeField).toBeFocused();
  const { code } = await latestMailbox(context);
  await codeField.fill(code);
  await page.getByRole("button", { name: "Continue" }).click();
  await page.waitForURL("**/account");
  await expect(page.getByRole("heading", { name: "My account" })).toBeVisible();
  return phone;
}

// Fills the code from the mailbox into the open code step and confirms it.
export async function enterLatestCode(
  page: Page,
  context: BrowserContext,
  label: string,
) {
  // The page before may be kept hidden with the same field (Next keeps visited pages).
  const field = page.getByLabel(label).filter({ visible: true });
  await expect(field).toBeFocused();
  const { code } = await latestMailbox(context);
  await field.fill(code);
  await page.getByRole("button", { name: "Continue" }).click();
}
