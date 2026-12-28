import AxeBuilder from "@axe-core/playwright";
import { expect, type BrowserContext, type Page } from "@playwright/test";

import { enterLatestCode } from "./account-e2e";
import { openBagFrom } from "./browsers-e2e";
import { freshPhone } from "./demo-mailbox-e2e";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

export const expectAccessible = async (page: Page) => {
  // The title of the next page arrives a moment after its content.
  await expect(page).toHaveTitle(/./);
  const axe = new AxeBuilder({ page }).withTags(WCAG_TAGS);
  expect((await axe.analyze()).violations).toEqual([]);
};

// Checkout steps shared by the e2e specs (L6–L8). Every order uses a new phone number.
export async function addToBag(page: Page, slug = "oxford-shirt") {
  await page.goto(`/p/${slug}`);
  return openBagFrom(page);
}

export async function startCheckout(page: Page) {
  const drawer = await addToBag(page);
  await drawer.getByRole("button", { name: "Checkout" }).click();
  await page.waitForURL("**/checkout/address?cid=*");
}

export async function choose(page: Page, label: string, option: string) {
  await page.getByRole("button", { name: label, exact: true }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
}

export async function fillAddress(page: Page) {
  const phone = freshPhone();
  // While the bag slides away, the page behind it takes no typing yet.
  await expect(page.getByRole("dialog", { name: "Your bag" })).toBeHidden();
  await page.getByLabel("Full name").fill("Rahim Uddin");
  await page.getByLabel("Mobile number").fill(phone);
  await choose(page, "Division", "Dhaka");
  await choose(page, "District", "Gazipur");
  await page.getByLabel("Area").fill("Tongi");
  await page.getByLabel("House, road and street").fill("House 1, Road 2");
  await page.getByRole("button", { name: "Continue to payment" }).click();
  await page.waitForURL("**/checkout/payment?cid=*");
  return phone;
}

// Cash on delivery with the phone code from the demo mailbox.
export async function payOnDelivery(
  page: Page,
  context: BrowserContext,
  phone: string,
) {
  await page.getByRole("button", { name: "Continue to review" }).click();
  const label = `Enter the 6-digit code sent to ${phone}`;
  await enterLatestCode(page, context, label);
  await page.waitForURL("**/checkout/review?cid=*");
}

export async function reachReview(page: Page, context: BrowserContext) {
  await startCheckout(page);
  const phone = await fillAddress(page);
  await payOnDelivery(page, context, phone);
  await expect(page.getByRole("button", { name: "Place order" })).toBeVisible();
}
