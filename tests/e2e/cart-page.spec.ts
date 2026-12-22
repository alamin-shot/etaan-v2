import { expect, test } from "@playwright/test";

import { enterLatestCode } from "../helpers/account-e2e";
import { addToBag, expectAccessible } from "../helpers/checkout-e2e";
import { freshPhone } from "../helpers/demo-mailbox-e2e";

// The bag page (L6): the same bag as the drawer, with its summary.
test("bag page: from the drawer, change, remove, empty; no index", async ({
  page,
}) => {
  await page.goto("/cart");
  const main = page.getByRole("main");
  await expect(main.getByText("Your bag is empty")).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  const drawer = await addToBag(page);
  await drawer.getByRole("link", { name: "View bag" }).click();
  await page.waitForURL("**/cart");
  await expect(drawer).toBeHidden();
  await expect(main.getByRole("link", { name: "Oxford shirt" })).toBeVisible();
  await expectAccessible(page);
  await main
    .getByRole("button", { name: "Increase quantity of Oxford shirt" })
    .click();
  await expect(main.getByRole("group", { name: "Quantity" })).toContainText(
    "2",
  );
  await main.getByRole("button", { name: "Remove Oxford shirt" }).click();
  await expect(main.getByText("Your bag is empty")).toBeVisible();
});

test("signing in brings the device's bag along (D-076)", async ({
  page,
  context,
}) => {
  test.setTimeout(60_000);
  await addToBag(page);
  await page.goto("/login?returnTo=%2Fcart");
  const phone = freshPhone();
  await page.getByLabel("Mobile number").fill(phone);
  await page.getByRole("button", { name: "Send code" }).click();
  await enterLatestCode(
    page,
    context,
    `Enter the 6-digit code sent to ${phone}`,
  );
  await page.waitForURL("**/cart");
  await expect(page.getByRole("main").getByText("Oxford shirt")).toBeVisible();
});
