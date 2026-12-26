import { expect, test } from "@playwright/test";

import {
  confirm,
  expectNoAxe,
  expectSaved,
  openPart,
  saveChanges,
  tick,
} from "../helpers/admin-parts-e2e";

// The shop's own lists, notes and unused invitations (plan 26 B, C).
test("add a colour; what is in use has no remove", async ({ page }) => {
  await openPart(page, "/settings/lists");
  await expectNoAxe(page);
  await expect(page.getByRole("button", { name: "Remove White" })).toHaveCount(
    0,
  );
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await saveChanges(page);
  await expect(
    page.getByText("Write a name of 1 to 40 characters."),
  ).toBeVisible();
  const names = page.getByRole("textbox", { name: "Name" });
  await names.last().fill("Rust");
  await page.getByRole("textbox", { name: "Colour" }).last().fill("#8a3b12");
  await page.getByRole("button", { name: "Move Rust up" }).click();
  await page.getByRole("button", { name: "Remove Bottle green" }).click();
  await saveChanges(page);
  await expectSaved(page);
  await page.reload();
  await expect(names).toHaveCount(2);
  await expect(names.last()).toHaveValue("Rust");
});

test("a new expense kind can be chosen, a hidden one can't", async ({
  page,
}) => {
  await openPart(page, "/settings/lists?list=expense-kinds");
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await page.getByRole("textbox", { name: "Name" }).last().fill("Printing");
  await tick(page.getByRole("checkbox", { name: "Can be chosen" }).nth(2));
  await saveChanges(page);
  await expectSaved(page);
  await page.goto(page.url().replace(/settings.*/, "expenses?add=1"));
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Kind", exact: true }).click();
  await expect(page.getByRole("option", { name: "Printing" })).toBeVisible();
  await expect(page.getByRole("option", { name: "Other" })).toHaveCount(0);
});

test("own notes can be corrected and deleted", async ({ page }) => {
  await openPart(page, "/orders/ord_2");
  const notes = page.getByRole("region", { name: "Notes" });
  await notes.getByRole("textbox").fill("Calll back");
  await notes.getByRole("button", { name: "Add note" }).click();
  await notes.getByRole("button", { name: "Edit note: Calll back" }).click();
  const dialog = page.getByRole("dialog", { name: "Edit note" });
  await dialog.getByLabel("Note").fill("Call back");
  await dialog.getByRole("button", { name: "Save" }).click();
  await expect(notes.getByText("Call back", { exact: true })).toBeVisible();
  await notes.getByRole("button", { name: "Delete" }).click();
  await confirm(page, "Delete");
  await expect(notes.getByText("Call back", { exact: true })).toHaveCount(0);
});
