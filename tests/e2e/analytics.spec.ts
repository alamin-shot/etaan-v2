import { expect, test, type Page } from "@playwright/test";

import { expectAccessible } from "../helpers/checkout-e2e";
import { openPage } from "../helpers/open-page";

// Nobody has answered yet (every other spec starts with "Reject", playwright.config.ts).
test.use({ storageState: { cookies: [], origins: [] } });

const banner = (page: Page) => page.getByRole("region", { name: "Cookies" });
const events = (page: Page) =>
  page.evaluate(() =>
    (window.dataLayer ?? [])
      .map((command) => Object.values(Object(command)))
      .filter(([kind]) => kind === "event")
      .map(([, name]) => String(name)),
  );
// Google is never reached: its script is answered with an empty one.
const blockGoogle = async (page: Page) => {
  const asked: string[] = [];
  await page.route(/googletagmanager|google-analytics/, (route) => {
    asked.push(route.request().url());
    return route.fulfill({ contentType: "text/javascript", body: "" });
  });
  return asked;
};

test("Accept: remembered, events go on, page views follow the visitor", async ({
  page,
  context,
}) => {
  const asked = await blockGoogle(page);
  await page.goto("/p/oxford-shirt", { waitUntil: "networkidle" });
  await expect(banner(page)).toBeVisible();
  await expectAccessible(page);
  await banner(page).getByRole("button", { name: "Accept" }).click();
  await expect(banner(page)).toHaveCount(0);
  const cookies = await context.cookies();
  expect(cookies.find((c) => c.name === "consent")?.value).toBe("granted");
  await expect.poll(() => asked.length).toBe(1);
  expect((await events(page)).sort()).toEqual(
    expect.arrayContaining(["page_view", "view_item"]),
  );
  await page
    .getByRole("navigation", { name: "Breadcrumb" })
    .getByRole("link", { name: "Shirts" })
    .click();
  await page.waitForURL("**/shirts");
  await expect.poll(() => events(page)).toContain("view_item_list");
  await page.reload({ waitUntil: "networkidle" });
  await expect(banner(page)).toHaveCount(0);
});

test("Reject: Google is never asked again and nothing is queued", async ({
  page,
}) => {
  const asked = await blockGoogle(page);
  await openPage(page, "/");
  await banner(page).getByRole("button", { name: "Reject" }).click();
  asked.length = 0;
  await page.goto("/p/oxford-shirt", { waitUntil: "networkidle" });
  await expect(banner(page)).toHaveCount(0);
  expect(await events(page)).toEqual([]);
  expect(asked).toEqual([]);
});

test("the footer opens the settings again, and a yes can be taken back", async ({
  page,
  context,
}) => {
  await blockGoogle(page);
  await page.goto("/about", { waitUntil: "networkidle" });
  await banner(page).getByRole("button", { name: "Accept" }).click();
  await page.getByRole("button", { name: "Cookie settings" }).click();
  const dialog = page.getByRole("dialog", { name: "Cookie settings" });
  const statistics = dialog.getByRole("checkbox", { name: "Statistics" });
  await expect(statistics).toBeChecked();
  await expectAccessible(page);
  await dialog.getByText("Statistics", { exact: true }).click();
  await dialog.getByRole("button", { name: "Save" }).click();
  await expect(dialog).toHaveCount(0);
  const saved = await context.cookies();
  expect(saved.find((c) => c.name === "consent")?.value).toBe("denied");
});
