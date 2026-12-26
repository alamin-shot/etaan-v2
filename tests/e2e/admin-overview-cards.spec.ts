import { expect, test } from "@playwright/test";

import { expectNoAxe, openPart, tick } from "../helpers/admin-parts-e2e";

// Staff choose which cards the overview shows, and in which order (plan 25 N).
test("hide a card, move one up; a reload keeps it", async ({ page }) => {
  await openPart(page, "/");
  const sizes = page.getByRole("region", { name: "Best-selling sizes" });
  await expect(sizes).toContainText("48 sold");
  await expect(
    page.getByRole("region", { name: "Orders by source" }),
  ).toContainText("Facebook");
  await expect(page.getByText("Gross profit")).toBeVisible();
  await page.getByRole("button", { name: "Choose cards" }).click();
  const dialog = page.getByRole("dialog");
  await expectNoAxe(page);
  await tick(dialog.getByRole("checkbox", { name: "Best sizes" }));
  for (let place = 0; place < 8; place += 1) {
    const up = dialog.getByRole("button", { name: "Move Low stock up" });
    if (await up.isDisabled()) break;
    await up.click();
  }
  await dialog.getByRole("button", { name: "Save" }).click();
  await expect(sizes).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("region", { name: "Low stock" })).toBeVisible();
  await expect(sizes).toHaveCount(0);
  const regions = page.locator("main").getByRole("region");
  const names = await regions.evaluateAll((all) =>
    all.map((one) => one.textContent?.slice(0, 9)),
  );
  expect(names.indexOf("Low stock")).toBeLessThan(names.indexOf("Top produ"));
});
