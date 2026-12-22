import { expect, test } from "@playwright/test";

import { fillAddress, startCheckout } from "../helpers/checkout-e2e";
import { track } from "../helpers/orders-e2e";
import { asksFor } from "../helpers/server-calls-e2e";

// The shop as it launches (D-292, D-300): no sign-in and no SMS service. A guest's bag becomes an
// order without any code. Runs on next dev, the only test server with CUSTOMER_SIGN_IN off.
test("a guest orders without an SMS code and tracks it @dev-only", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const codes: string[] = [];
  page.on("request", (request) => {
    if (asksFor(request, /phone-code|otp/)) codes.push(request.url());
  });
  await startCheckout(page);
  await expect(page.getByLabel("Email (optional)")).toHaveAccessibleDescription(
    "We send order updates by email only. Without an email, you can still track your order.",
  );
  const phone = await fillAddress(page);
  await expect(
    page.getByText(`We may call ${phone} to confirm your order.`),
  ).toBeVisible();
  await page.getByRole("button", { name: "Continue to review" }).click();
  await page.waitForURL("**/checkout/review?cid=*");
  await page.getByRole("button", { name: "Place order" }).click();
  await page.waitForURL("**/order/*/success");
  const placed = await page.getByText(/ET-\d{8}/).textContent();
  expect(codes).toEqual([]);

  await page.goto("/track");
  await track(page, /ET-\d{8}/.exec(placed ?? "")?.[0] ?? "", phone);
  await expect(
    page.getByRole("list", { name: "Order progress" }),
  ).toBeVisible();
});
