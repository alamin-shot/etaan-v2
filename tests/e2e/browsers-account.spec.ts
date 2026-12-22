import { expect, test } from "@playwright/test";

import { signInToAccount } from "../helpers/account-e2e";

// Customer sign-in with a code, kept after a reload, in every browser (plan 22 §4.9).
test("sign in with a phone code and stay signed in", async ({
  page,
  context,
}) => {
  await signInToAccount(page, context);
  await page.reload();
  await expect(page.getByRole("heading", { name: "My account" })).toBeVisible();
});
