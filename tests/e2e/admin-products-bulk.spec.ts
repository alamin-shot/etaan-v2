import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { adminUrl, staffSignIn } from "../helpers/admin-e2e";
import { ADMIN_DATA_URL } from "../helpers/e2e-servers";

// Bulk saves (A2 batch 3, D-261) on their own server and mock store (wiped each run), so the
// shop specs never see these edits. Serial: each step builds on the last.
test.use({ baseURL: ADMIN_DATA_URL });
test.describe.configure({ mode: "serial" });

const rowBoxes = (page: Page) =>
  page.getByRole("checkbox", { name: /^Select (?!all on this page)/ });

// The box is visually hidden behind its label: tick it as a keyboard user does.
async function tick(page: Page, name: string) {
  const box = page.getByRole("checkbox", { name });
  // Under full load a key press can land before the table is interactive: press until it sticks.
  await expect(async () => {
    if (!(await box.isChecked())) {
      await box.focus();
      await page.keyboard.press("Space");
    }
    await expect(box).toBeChecked({ timeout: 1_000 });
  }).toPass();
}

async function open(page: Page, baseURL: string | undefined, path: string) {
  await page.goto(adminUrl(baseURL, "/"));
  await staffSignIn(page, "catalog@staff.test");
  await page.goto(adminUrl(baseURL, path));
}

// The product names of the first rows, from their tick boxes ("Select Oxford shirt").
async function rowNames(page: Page, count: number) {
  const names: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const snapshot = await rowBoxes(page).nth(i).ariaSnapshot();
    names.push(/"Select (.+)"/.exec(snapshot)?.[1] ?? "");
  }
  return names;
}

const bar = (page: Page) => page.getByRole("region", { name: "Bulk actions" });

test.describe("admin products bulk actions", () => {
  test("archive two products, then publish them again", async ({
    page,
    baseURL,
  }) => {
    await open(page, baseURL, "/products?sort=name");
    const names = await rowNames(page, 2);
    for (const name of names) await tick(page, `Select ${name}`);
    await bar(page).getByRole("button", { name: "Archive" }).click();
    const archive = page.getByRole("dialog", { name: "Archive 2 products?" });
    await archive.getByRole("button", { name: "Archive" }).click();
    await expect(page.getByText("2 products updated.")).toBeVisible();
    await page.goto(adminUrl(baseURL, "/products?status=archived&sort=name"));
    for (const name of names)
      await expect(page.getByRole("link", { name, exact: true })).toBeVisible();
    await tick(page, "Select all on this page");
    await bar(page).getByRole("button", { name: "Publish" }).click();
    const publish = page.getByRole("dialog", { name: "Publish 2 products?" });
    await publish.getByRole("button", { name: "Publish" }).click();
    await expect(page.getByText("2 products updated.")).toBeVisible();
    await expect(
      page.getByText("Nothing matches these filters."),
    ).toBeVisible();
    // The list is empty now and the result can still be read (D-301).
    await expect(page.getByText("2 products updated.")).toBeVisible();
  });

  test("change the category of one product", async ({ page, baseURL }) => {
    await open(page, baseURL, "/products?sort=-name");
    const [name] = await rowNames(page, 1);
    await tick(page, `Select ${name!}`);
    await bar(page).getByRole("button", { name: "Change category" }).click();
    const dialog = page.getByRole("dialog", {
      name: "Change category of 1 products",
    });
    await dialog.getByRole("button", { name: /New category/ }).click();
    await page.getByRole("option", { name: "Women · Tops" }).click();
    await dialog.getByRole("button", { name: "Apply" }).click();
    await expect(page.getByText("1 products updated.")).toBeVisible();
    await page.goto(
      adminUrl(baseURL, "/products?category=women%2Ftops&sort=-name"),
    );
    await expect(
      page.getByRole("link", { name: name!, exact: true }),
    ).toBeVisible();
  });
});
