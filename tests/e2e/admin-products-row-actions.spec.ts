import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { adminUrl } from "../helpers/admin-e2e";
import { openAs } from "../helpers/admin-editor-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";

// Edit and the ⋯ menu on a product row (D-277), by keyboard, on the isolated admin-data server.
test.use({ baseURL: ADMIN_DATA_URL });

const NAME = "Drawstring trousers";
const item = (page: Page, name: string) =>
  page.getByRole("menuitem", { name, exact: true });

// Under full load a key press can land before the table is interactive: press until it opens.
async function openMenu(page: Page, name: string) {
  const more = page.getByRole("button", { name: `More actions for ${name}` });
  await expect(async () => {
    if ((await more.getAttribute("aria-expanded")) !== "true") {
      await more.focus();
      await page.keyboard.press("Enter");
    }
    await expect(more).toHaveAttribute("aria-expanded", "true", {
      timeout: 1_000,
    });
  }).toPass();
  return more;
}

test("⋯ menu works by keyboard; duplicate, then delete the draft; archive", async ({
  page,
  baseURL,
}) => {
  await openAs(page, baseURL, "/products?q=drawstring");
  await expect(
    page.getByRole("link", { name: `Edit ${NAME}`, exact: true }),
  ).toBeVisible();

  const more = await openMenu(page, NAME);
  const menu = page.getByRole("menu", { name: `More actions for ${NAME}` });
  await expect(menu.getByRole("menuitem")).toHaveText([
    "Edit",
    "Duplicate",
    "Archive",
  ]);
  await expect(item(page, "Edit")).toBeFocused();
  // It opens at its own button, not in a corner of the screen.
  const [button, list] = [await more.boundingBox(), await menu.boundingBox()];
  expect(Math.abs((list?.x ?? 0) - (button?.x ?? 999))).toBeLessThan(250);
  expect(Math.abs((list?.y ?? 0) - (button?.y ?? 999))).toBeLessThan(250);
  await page.keyboard.press("ArrowDown");
  await expect(item(page, "Duplicate")).toBeFocused();
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(more).toBeFocused();

  await openMenu(page, NAME);
  await item(page, "Duplicate").click();
  await expect(
    page.getByRole("heading", { level: 1, name: `${NAME} (copy)` }),
  ).toBeVisible();

  await page.goto(adminUrl(baseURL, "/products?q=drawstring"));
  await openMenu(page, `${NAME} (copy)`);
  await item(page, "Delete").click();
  const remove = page.getByRole("dialog", { name: "Delete this draft?" });
  await remove.getByRole("button", { name: "Delete", exact: true }).click();
  await expect(page.getByText(`“${NAME} (copy)” deleted.`)).toBeVisible();
  await expect(page.getByRole("row")).toHaveCount(2);

  await openMenu(page, NAME);
  await item(page, "Archive").click();
  const archive = page.getByRole("dialog", { name: "Archive this product?" });
  await page.keyboard.press("Escape");
  await expect(archive).toBeHidden();
  await expect(more).toBeFocused();
  await openMenu(page, NAME);
  await item(page, "Archive").click();
  await archive.getByRole("button", { name: "Archive", exact: true }).click();
  await expect(page.getByText(`“${NAME}” archived.`)).toBeVisible();
  await openMenu(page, NAME);
  await expect(item(page, "Archive")).toHaveCount(0);
});
