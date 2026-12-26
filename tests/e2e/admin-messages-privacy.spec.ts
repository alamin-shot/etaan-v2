import { expect, test } from "@playwright/test";

import {
  confirm,
  expectNoAxe,
  openPart,
  shown,
} from "../helpers/admin-parts-e2e";

// Message templates and personal data (plan 26 E).
test("a template with a typo is refused; a good one shows on the order", async ({
  page,
}) => {
  const title = `Thanks ${Date.now()}`;
  await openPart(page, "/settings/messages");
  await expectNoAxe(page);
  await page.getByRole("button", { name: "Add template" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Name").fill(title);
  const text = dialog.getByLabel("Message");
  await text.fill("Thank you {nmae}!");
  await dialog.getByRole("button", { name: "Save", exact: true }).click();
  await expect(dialog.getByText(/Only these can be filled in/)).toBeVisible();
  await text.fill("Thank you {name}, for {number}");
  await dialog.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByRole("heading", { name: title })).toBeVisible();

  await page.goto(page.url().replace(/settings.*/, "orders/ord_1"));
  await page.getByRole("button", { name: "WhatsApp message" }).click();
  await expectNoAxe(page);
  const link = page.getByRole("link", { name: `Open in WhatsApp: ${title}` });
  await expect(link).toHaveAttribute(
    "href",
    /^https:\/\/wa\.me\/880\d+\?text=Thank%20you%20[^{]+ET-/,
  );
});

test("the owner joins two records and removes a person", async ({ page }) => {
  for (const [name, phone] of [
    ["Mina Akter", "01711000071"],
    ["Mina A", "01711000072"],
  ] as const) {
    if (page.url() === "about:blank") await openPart(page, "/customers/new");
    else await page.goto(page.url().replace(/customers.*/, "customers/new"));
    await page.getByLabel("Full name").fill(name);
    await page.getByLabel("Phone number").fill(phone);
    await page.getByRole("button", { name: "Create" }).click();
    await expect(page.getByRole("heading", { name, level: 1 })).toBeVisible();
  }
  await page.getByRole("button", { name: "Join two records" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel(/Phone number/).fill("01711000071");
  await dialog.getByRole("button", { name: "Show the record" }).click();
  await expect(dialog.getByText(/Mina Akter, 01711000071/)).toBeVisible();
  await dialog.getByRole("button", { name: "Join them" }).click();
  await expect(dialog).toHaveCount(0);
  await page.getByRole("button", { name: "Remove personal data" }).click();
  await confirm(page, "Remove for good");
  await page.waitForURL(/customers$/);
  await expect(shown(page.getByText("Mina A"))).toHaveCount(0);
});

test("support can't remove a person", async ({ page }) => {
  await openPart(page, "/customers/cus_nadia", "support");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Remove personal data" }),
  ).toHaveCount(0);
});
