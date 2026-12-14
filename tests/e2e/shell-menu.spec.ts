import { expect, test } from "@playwright/test";

// D-208/D-209: ☰ menu keyboard, Esc, focus return, audience tabs, close on navigation.
test("menu opens from ☰, Esc closes it and focus returns to ☰", async ({
  page,
}) => {
  await page.goto("/en", { waitUntil: "networkidle" });
  const button = page.getByRole("button", { name: "Open menu" });
  await button.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog).toBeVisible();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(
    dialog.getByRole("link", { name: "Shirts", exact: true }),
  ).toBeVisible();

  await dialog.getByRole("tab", { name: "Juniors" }).click();
  await expect(dialog.getByRole("link", { name: "Boys" })).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Panjabi" })).toBeHidden();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
});

test("menu links are in the server HTML for crawlers", async ({ request }) => {
  const html = await (await request.get("/en")).text();
  for (const href of [
    "/en/c/men/shirts",
    "/en/c/women/kurtis",
    "/en/c/juniors/boys",
  ]) {
    expect(html).toContain(`href="${href}"`);
  }
});

test("following a menu link closes the menu", async ({ page }) => {
  await page.goto("/en", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await dialog.getByRole("link", { name: "FAQ" }).click();
  await expect(page).toHaveURL(/\/en\/faq$/);
  await expect(dialog).toBeHidden();
});

test("phones: full-screen menu with dark theme row and language switch", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/bn", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "মেনু খুলুন" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  // Wait for the slide-in to finish, then the panel covers the whole width.
  await expect
    .poll(async () => (await dialog.boundingBox())?.x ?? -1)
    .toBeCloseTo(0, 0);
  expect((await dialog.boundingBox())?.width).toBeCloseTo(360, 0);
  await expect(dialog.getByRole("switch")).toBeVisible();
  await expect(dialog.getByRole("link", { name: "English" })).toBeVisible();
});
