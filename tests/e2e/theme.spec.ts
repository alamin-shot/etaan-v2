import { expect, test } from "@playwright/test";

// D-182: the choice survives a reload and is applied before first paint (no light flash).
test("theme toggle persists and applies before paint", async ({ page }) => {
  await page.goto("/en/dev/ui", { waitUntil: "networkidle" });
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "light");
  await page
    .getByRole("button", { name: "Switch to dark theme" })
    .first()
    .click();
  await expect(html).toHaveAttribute("data-theme", "dark");

  // Record the attribute as soon as <body> exists, before hydration.
  await page.addInitScript(() => {
    document.addEventListener("readystatechange", () => {
      if (document.readyState === "interactive")
        sessionStorage.setItem(
          "early-theme",
          document.documentElement.dataset.theme ?? "",
        );
    });
  });
  await page.reload({ waitUntil: "networkidle" });
  expect(await page.evaluate(() => sessionStorage.getItem("early-theme"))).toBe(
    "dark",
  );
  await expect(
    page.getByRole("button", { name: "Switch to light theme" }).first(),
  ).toBeVisible();
});

test("theme follows a change made in another tab", async ({ context }) => {
  const a = await context.newPage();
  const b = await context.newPage();
  await a.goto("/en/dev/ui", { waitUntil: "networkidle" });
  await b.goto("/en/dev/ui", { waitUntil: "networkidle" });
  await a.getByRole("button", { name: "Switch to dark theme" }).first().click();
  await expect(b.locator("html")).toHaveAttribute("data-theme", "dark");
});
