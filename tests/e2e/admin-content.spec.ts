import { expect, test } from "@playwright/test";

import {
  expectNoAxe,
  expectSaved,
  openPart,
  saveChanges,
} from "../helpers/admin-parts-e2e";

// Page texts (plan 24 H): typed with headings, bold and links; kept through a reload; no HTML.
test("write a page, reload in the middle, save", async ({ page }) => {
  await openPart(page, "/content/pages/about");
  const text = page.getByRole("textbox", { name: "Text", exact: true });
  await expect(text.getByRole("heading", { level: 2 })).toHaveText(
    "Who we are",
  );
  await text.getByText("We make clothes in Dhaka.").click();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await page.keyboard.type("Visit our questions");
  await page.keyboard.press("Shift+Home");
  const linkButton = page.getByRole("button", { name: "Link", exact: true });
  await expect(linkButton).toBeEnabled();
  await page.getByRole("button", { name: "Bold" }).click();
  await linkButton.click();
  const address = page.getByLabel("Where the link leads");
  await address.fill("javascript:alert(1)");
  await address.press("Enter");
  await expect(page.getByText("This address can't be used.")).toBeVisible();
  await address.fill("/faq");
  await address.press("Enter");
  const link = text.getByRole("link", { name: "Visit our questions" });
  await expect(link).toHaveAttribute("href", "/faq");
  await expectNoAxe(page);

  await page.waitForTimeout(900); // the draft is written after a short pause
  await page.reload();
  await page.getByRole("button", { name: "Bring them back" }).click();
  await expect(link).toBeVisible();
  await saveChanges(page);
  await expectSaved(page);
  await page.reload();
  await expect(link).toHaveAttribute("href", "/faq");
  await expect(
    page.getByRole("button", { name: "Bring them back" }),
  ).toHaveCount(0);
});

test("questions, legal note", async ({ page }) => {
  await openPart(page, "/content/pages/faq");
  await page.getByRole("button", { name: "Add a question" }).click();
  await page.getByLabel("Question").last().fill("Do you deliver to Sylhet?");
  await page.getByLabel("Answer").last().fill("Yes, in 3 to 5 days.");
  await saveChanges(page);
  await expectSaved(page);
  await expectNoAxe(page);
  await page.goto(page.url().replace("faq", "terms"));
  await expect(
    page.getByText("Have legal texts checked before you publish them."),
  ).toBeVisible();
});

test("home page sections, announcement and a size guide", async ({ page }) => {
  await openPart(page, "/content/home");
  await expectNoAxe(page);
  await page
    .getByRole("button", { name: "Move Product row: New in down" })
    .click();
  await saveChanges(page);
  await expectSaved(page);
  await page.reload();
  await expect(page.getByLabel("Title").first()).toHaveValue("Best sellers");

  await openAt(page, "announcement");
  await page.getByRole("button", { name: "Add a message" }).click();
  await page.getByRole("textbox", { name: "Text" }).last().fill("Eid sale");
  await saveChanges(page);
  await expectSaved(page);
  await expectNoAxe(page);

  await openAt(page, "size-guides/mens-shirts");
  const chest = page.getByLabel("Chest, size M, cm");
  await chest.fill("101.5");
  await saveChanges(page);
  await expectSaved(page);
  await expectNoAxe(page);
});

async function openAt(page: Parameters<typeof openPart>[0], path: string) {
  await page.goto(`${new URL(page.url()).origin}/admin/content/${path}`);
  await page.waitForLoadState("networkidle");
}
