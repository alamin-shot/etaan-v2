import { expect, test, type Page } from "@playwright/test";

import {
  expectAccessible,
  fillAddress,
  payOnDelivery,
  startCheckout,
} from "../helpers/checkout-e2e";

const main = (page: Page) => page.getByRole("main");

// The whole way as a guest (L7–L8): address → payment with a phone code → review → order. Every
// screen survives a refresh.
test("a guest orders with cash on delivery", async ({ page, context }) => {
  test.setTimeout(60_000);
  await startCheckout(page);
  await expect(page.getByText("No account needed.")).toBeVisible();
  await expect(page.getByText(/We're holding your items for/)).toBeVisible();
  await expectAccessible(page);

  await page.getByRole("button", { name: "Continue to payment" }).click();
  await expect(page.getByText("Choose a division.")).toBeVisible();
  await expect(page.getByLabel("Full name")).toBeFocused();

  const phone = await fillAddress(page);
  await page.reload();
  await expect(page.getByRole("radio")).toBeChecked();
  await expectAccessible(page);
  await payOnDelivery(page, context, phone);

  await page.reload();
  await expect(main(page).getByText("House 1, Road 2")).toBeVisible();
  await expect(main(page).getByText(phone)).toBeVisible();
  await expect(main(page).getByText("Tongi, Gazipur, Dhaka")).toBeVisible();
  await expectAccessible(page);
  await page.getByRole("link", { name: "Change address" }).click();
  await expect(page.getByLabel("Area")).toHaveValue("Tongi");
  await page.goBack();

  await page.getByRole("button", { name: "Place order" }).dblclick();
  await page.waitForURL("**/order/*/success");
  const number = page.getByText(/ET-\d{8}/);
  await expect(number).toBeVisible();
  const first = await number.textContent();
  await expect(page.getByText(/Pay ৳[\d,]+ in cash/)).toBeVisible();
  await expectAccessible(page);
  await page.reload();
  await expect(number).toHaveText(first ?? "");
  await expect(
    page.getByRole("button", { name: "Bag", exact: true }),
  ).toBeVisible();
});

test("the steps cannot be skipped, and the address is never in the URL", async ({
  page,
}) => {
  await startCheckout(page);
  const { search } = new URL(page.url());
  await page.goto(`/checkout/review${search}`);
  await page.waitForURL("**/checkout/address?cid=*");
  await fillAddress(page);
  expect(new URL(page.url()).search).toBe(search);
  await page.goto(`/checkout/review${search}`);
  await page.waitForURL("**/checkout/payment?cid=*");
});

test("no checkout, or someone else's: back to the bag; an order stays private", async ({
  page,
  browser,
}) => {
  await page.goto("/checkout/address");
  await page.waitForURL("**/cart");
  await startCheckout(page);
  const url = page.url();
  const stranger = await browser.newContext();
  const other = await stranger.newPage();
  await other.goto(url);
  await other.waitForURL("**/cart");
  await other.goto(new URL("/order/ord_nope/success", url).href);
  await expect(other.getByRole("heading", { level: 1 })).toHaveText(
    "We can't show this order here",
  );
  await stranger.close();
  expect((await page.goto("/checkout/delivery"))?.status()).toBe(404);
});
