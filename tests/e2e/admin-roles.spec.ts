import { expect, test } from "@playwright/test";

import {
  expectNoAxe,
  expectSaved,
  openPart,
  saveChanges,
  shown,
  tick,
} from "../helpers/admin-parts-e2e";

// Own roles (plan 26 E).
test("a new role starts as a copy and gets one more right", async ({
  page,
}) => {
  await openPart(page, "/staff");
  await page
    .getByRole("main")
    .getByRole("link", { name: "Roles and permissions" })
    .click();
  await page.getByRole("button", { name: "New role" }).click();
  await expectNoAxe(page);
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Name").fill("Weekend help");
  await dialog.getByRole("button", { name: "Start from" }).click();
  await page.getByRole("option", { name: "Viewer" }).click();
  await dialog.getByRole("button", { name: "Create" }).click();
  await page.waitForURL(/staff\/roles\/role-/);
  const returns = page.getByRole("group", { name: "Returns" });
  await tick(returns.getByRole("checkbox", { name: "Change" }));
  await expect(returns.getByRole("checkbox", { name: "See" })).toBeChecked();
  await expectNoAxe(page);
  await saveChanges(page);
  await expectSaved(page);
  await page.goto(page.url().replace(/staff\/.*/, "staff"));
  await page.getByRole("button", { name: "Invite someone" }).click();
  await dialog.getByRole("button", { name: /^Role/ }).click();
  await expect(
    page.getByRole("option", { name: "Weekend help" }),
  ).toBeVisible();
});

test("a built-in role is only read; one in use stays", async ({ page }) => {
  await openPart(page, "/staff/roles/support");
  await expect(page.getByText(/This role is built in/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCount(
    0,
  );
  await page.goto(page.url().replace(/roles\/.*/, "roles"));
  await page
    .getByRole("button", { name: "More for Packing team" })
    .first()
    .click();
  await page.getByRole("menuitem", { name: "Delete" }).click();
  const refusal = page.getByRole("alert").filter({ hasText: "Packing team" });
  await expect(refusal).toContainText("in use");
  await expect(
    shown(page.getByRole("link", { name: "Packing team" })),
  ).toBeVisible();
});
