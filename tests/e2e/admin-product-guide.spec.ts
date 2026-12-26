import { expect, test } from "@playwright/test";

import { expectNoAxe, openPart } from "../helpers/admin-parts-e2e";

// The guide of the product form and the menu's "Users and permissions" (D-330).
test("the form says what is missing and leads there", async ({ page }) => {
  await openPart(page, "/products/new");
  const guide = page.getByRole("region", {
    name: "What still needs filling in",
  });
  await expect(page.getByRole("tab", { name: "Basics 4 left" })).toBeVisible();
  await guide.getByRole("button", { name: "Go to Name" }).click();
  const name = page.getByRole("textbox", { name: "Name", exact: true });
  await expect(name).toBeFocused();
  await name.fill("Guide test");
  await expect(page.getByRole("tab", { name: "Basics 3 left" })).toBeVisible();
  await expect(guide.getByRole("button", { name: "Go to Name" })).toHaveCount(
    0,
  );
  await guide.getByRole("button", { name: "Go to Colours" }).click();
  await expect(page.getByRole("tab", { name: /^Variants/ })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.getByText("Choose colours and sizes first.")).toBeVisible();
  await expect(page.getByText("Choose a category on the Basics")).toBeVisible();
  await expectNoAxe(page);
  await page.getByRole("button", { name: "Next: Photos" }).click();
  await page.getByRole("button", { name: "Back: Variants" }).click();
  await page.getByRole("button", { name: "Back: Basics" }).click();
  await expect(name).toHaveValue("Guide test");
});

test("users and roles have their own place in the menu", async ({ page }) => {
  await openPart(page, "/staff");
  const menu = page
    .getByRole("list", { name: "Users and permissions" })
    .filter({ visible: true });
  await expect(menu.getByRole("link", { name: "Users" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await menu.getByRole("link", { name: "Roles and permissions" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Roles and permissions" }),
  ).toBeVisible();
  await expect(menu.getByRole("link", { name: "Users" })).not.toHaveAttribute(
    "aria-current",
    "page",
  );
});
