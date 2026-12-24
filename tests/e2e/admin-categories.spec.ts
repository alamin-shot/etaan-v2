import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { adminUrl } from "../helpers/admin-e2e";
import { choose, openAs } from "../helpers/admin-editor-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";
import { expectMoved } from "../helpers/moved-address-e2e";
import { prerenderErrors } from "../helpers/server-log";

// Categories minimum (L3, D-268) on the isolated admin-data server: create (hidden), show in the
// menu, change the web address (old one → 308 at once), then delete it while empty. A category
// added after the build answers 200 with no prerender error logged (plan 19).
test.use({ baseURL: ADMIN_DATA_URL });

const text = (page: Page, name: string) =>
  page.getByRole("textbox", { name, exact: true });

const saveAndWait = async (page: Page) => {
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Changes saved.")).toBeVisible();
};

test("create, show, re-address and delete a category", async ({
  page,
  baseURL,
}) => {
  await openAs(page, baseURL, "/categories/new");
  await choose(page, "Group", "Men · Topwear");
  await choose(page, "Size set", "men-tops");
  await text(page, "Name").fill("E2E linen");
  await text(page, "Web address").fill("e2e-linen");
  await page.getByRole("button", { name: "Create category" }).click();
  await expect(page).toHaveURL(/\/categories\/men\/e2e-linen$/);

  const shown = page.getByRole("checkbox", { name: "Show in the shop menu" });
  await expect(async () => {
    if (!(await shown.isChecked())) {
      await page.getByText("Show in the shop menu", { exact: true }).click();
    }
    await expect(shown).toBeChecked({ timeout: 1_000 });
  }).toPass();
  await saveAndWait(page);
  // The menu refreshes in the background (D-265): an earlier copy may answer once first.
  await expect(async () => {
    const men = await page.request.get(`${baseURL}/c/men`);
    expect(await men.text()).toContain('href="/c/men/e2e-linen"');
  }).toPass({ timeout: 15_000 });
  const first = await page.request.get(`${baseURL}/c/men/e2e-linen`);
  expect(first.status()).toBe(200);
  expect(await first.text()).toContain("E2E linen");
  expect(prerenderErrors()).toEqual([]);

  await text(page, "Web address").fill("e2e-linen-2");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page).toHaveURL(/\/categories\/men\/e2e-linen-2$/);
  await expectMoved(page, `${baseURL}/c/men/e2e-linen`, "/c/men/e2e-linen-2");
  expect(
    (await page.request.get(`${baseURL}/c/men/e2e-linen-2`)).status(),
  ).toBe(200);

  await page.goto(adminUrl(baseURL, "/categories"));
  const fold = page.getByRole("button", { name: "Categories in Topwear" });
  await fold.click();
  await expect(page.getByRole("link", { name: "E2E linen" })).toBeHidden();
  await fold.click();
  await page.getByRole("button", { name: "Delete E2E linen" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Delete", exact: true })
    .click();
  await expect(page.getByRole("link", { name: "E2E linen" })).toHaveCount(0);
});
