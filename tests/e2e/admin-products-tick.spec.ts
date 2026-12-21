import { expect, test } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";

// The bulk dialogs load with the first ticked row (D-275): the list must stay on screen meanwhile
// (React hides a suspended part with `display: none`).
test("ticking the first row never hides the list", async ({
  page,
  baseURL,
}) => {
  await page.goto(adminUrl(baseURL, "/"));
  await staffSignIn(page, "catalog@staff.test");
  await page.goto(adminUrl(baseURL, "/products"));
  const box = page.getByRole("checkbox", { name: /^Select (?!all)/ }).first();
  await expect(box).toBeVisible();
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    const table = document.querySelector("main table");
    new MutationObserver(() => {
      if (!table?.checkVisibility()) document.body.dataset.listHidden = "yes";
    }).observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
      subtree: true,
    });
  });
  await box.focus();
  await page.keyboard.press("Space");
  await expect(page.getByText("1 selected")).toBeVisible();
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Archive", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.locator("body")).not.toHaveAttribute("data-list-hidden");
});
