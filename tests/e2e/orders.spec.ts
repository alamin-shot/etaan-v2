import { expect, test, type Page } from "@playwright/test";

import { expectAccessible } from "../helpers/checkout-e2e";
import {
  placeGuestOrder,
  signInFromPrompt,
  track,
} from "../helpers/orders-e2e";

const main = (page: Page) => page.getByRole("main");

// The customer's order pages (L9).
test("a guest signs in on the success page and the order is in My orders", async ({
  page,
  context,
  browser,
}) => {
  test.setTimeout(90_000);
  const { phone, number, id } = await placeGuestOrder(page, context);
  await expect(
    main(page).getByRole("list", { name: "Order progress" }),
  ).toBeVisible();
  await signInFromPrompt(page, context, phone);
  await page.waitForURL(`**/order/${id}/success`);
  await expect(page.getByText("Track your order and get updates")).toHaveCount(
    0,
  );

  await page.goto("/account");
  await page.getByRole("link", { name: "My orders" }).click();
  await page.waitForURL("**/account/orders");
  await expectAccessible(page);
  await page.getByRole("link", { name: `View order ${number}` }).click();
  await page.waitForURL(`**/account/orders/${id}`);
  await expect(main(page).getByText("House 1, Road 2")).toBeVisible();
  await expect(main(page).getByText(/Pay ৳[\d,]+ in cash/)).toBeVisible();
  await expectAccessible(page);

  const stranger = await (await browser.newContext()).newPage();
  await stranger.goto(new URL(`/account/orders/${id}`, page.url()).href);
  await stranger.waitForURL("**/login?returnTo=*");
  await stranger.context().close();
});

test("tracking needs the number and the phone, and shows no personal data", async ({
  page,
  context,
  browser,
}) => {
  test.setTimeout(90_000);
  const { phone, number } = await placeGuestOrder(page, context);
  const other = await (await browser.newContext()).newPage();
  await other.goto(new URL("/", page.url()).href);
  await other
    .getByRole("contentinfo")
    .getByRole("link", { name: "Track your order" })
    .click();
  await other.waitForURL("**/track");
  await expectAccessible(other);

  await other.getByRole("button", { name: "Track order" }).click();
  await expect(
    other.getByText("Enter your order number, like ET-12345678."),
  ).toBeVisible();
  await track(other, number, "01712345678");
  const notFound = other.getByText("We can't find an order with this number", {
    exact: false,
  });
  await expect(notFound).toBeVisible();

  await track(other, number.toLowerCase(), phone);
  await expect(
    other.getByRole("heading", { name: `Order number: ${number}` }),
  ).toBeVisible();
  await expect(
    main(other).getByRole("list", { name: "Order progress" }),
  ).toContainText("Order placed");
  await expect(other.getByText("Rahim Uddin")).toHaveCount(0);
  await expect(other.getByText("House 1, Road 2")).toHaveCount(0);
  expect(new URL(other.url()).search).toBe("");
  await expectAccessible(other);
  await expect(
    main(other).getByRole("link", { name: "Sign in" }),
  ).toHaveAttribute("href", "/login?returnTo=%2Faccount%2Forders");
  await other.context().close();
});

// A link that starts with "//" leads to another website (found in L9).
test("no link in the shop's pages starts with two slashes", async ({
  request,
}) => {
  for (const path of ["/", "/faq", "/track", "/cart"]) {
    expect(await (await request.get(path)).text()).not.toContain('href="//');
  }
});
