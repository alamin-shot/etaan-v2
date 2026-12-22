import { expect, type BrowserContext, type Page } from "@playwright/test";

import { enterLatestCode } from "./account-e2e";
import { fillAddress, payOnDelivery, startCheckout } from "./checkout-e2e";
import { live } from "./live";

// A guest order from bag to success page (L8–L9). Returns its number, id and local phone.
export async function placeGuestOrder(page: Page, context: BrowserContext) {
  await startCheckout(page);
  const phone = await fillAddress(page);
  await payOnDelivery(page, context, phone);
  await page.getByRole("button", { name: "Place order" }).click();
  await page.waitForURL("**/order/*/success");
  const text = await page.getByText(/ET-\d{8}/).textContent();
  const number = /ET-\d{8}/.exec(text ?? "")?.[0] ?? "";
  const id = new URL(page.url()).pathname.split("/")[2] ?? "";
  return { phone, number, id };
}

// The sign-in offer on the success page: one tap, then the code in the same place.
export async function signInFromPrompt(
  page: Page,
  context: BrowserContext,
  phone: string,
) {
  await page.getByRole("button", { name: "Send code" }).click();
  await enterLatestCode(
    page,
    context,
    `Enter the 6-digit code sent to ${phone}`,
  );
  await expect(page.getByRole("button", { name: "Send code" })).toHaveCount(0);
}

export async function track(page: Page, number: string, phone: string) {
  await page.getByLabel("Order number").fill(number);
  await page.getByLabel("Mobile number").fill(phone);
  await (await live(page.getByRole("button", { name: "Track order" }))).click();
}
