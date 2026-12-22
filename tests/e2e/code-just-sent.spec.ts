import { expect, test, type Page } from "@playwright/test";

import { enterLatestCode } from "../helpers/account-e2e";
import { fillAddress, startCheckout } from "../helpers/checkout-e2e";
import { freshPhone } from "../helpers/demo-mailbox-e2e";
import { live } from "../helpers/live";
import { asksFor } from "../helpers/server-calls-e2e";

// Asking again within 60 s continues with the code just sent, without a new one (D-289).
const countSends = (page: Page, url: RegExp) => {
  const sent: string[] = [];
  page.on("request", (request) => {
    if (asksFor(request, url)) sent.push(request.url());
  });
  return sent;
};
const resend = (page: Page) =>
  page.getByRole("button", { name: /Resend code in \d+s/ });

test("checkout: reload the payment page, ask again, use the first code", async ({
  page,
  context,
}) => {
  const sent = countSends(page, /\/phone-code$/);
  await startCheckout(page);
  const phone = await fillAddress(page);
  const next = page.getByRole("button", { name: "Continue to review" });
  await next.click();
  await expect(resend(page)).toBeVisible();
  await page.reload();
  await (await live(next)).click();
  await expect(resend(page)).toBeVisible();
  await enterLatestCode(
    page,
    context,
    `Enter the 6-digit code sent to ${phone}`,
  );
  await page.waitForURL("**/checkout/review?cid=*");
  expect(sent).toHaveLength(1);
});

test("sign-in: the same number after a reload; another number gets its own code", async ({
  page,
}) => {
  const sent = countSends(page, /^\/auth\/otp\/send$/);
  const phone = freshPhone();
  const ask = async (number: string) => {
    await page.goto("/login");
    const send = await live(page.getByRole("button", { name: "Send code" }));
    await page.getByLabel("Mobile number").fill(number);
    await send.click();
    await expect(page.getByText(`We sent a code to ${number}.`)).toBeVisible();
  };
  await ask(phone);
  await ask(phone);
  expect(sent).toHaveLength(1);
  await ask(freshPhone());
  expect(sent).toHaveLength(2);
});
