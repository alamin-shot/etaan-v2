import { expect, type BrowserContext } from "@playwright/test";

// Reads the newest message of this browser's demo mailbox (D-229) in a second tab.
export async function latestMailbox(context: BrowserContext) {
  const page = await context.newPage();
  await page.goto("/demo/mailbox");
  const row = page.locator("tbody tr").first();
  await expect(row).toBeVisible();
  const codeCell = row.getByTestId("mailbox-code");
  const linkCell = row.getByRole("link");
  const code = (await codeCell.count())
    ? ((await codeCell.textContent()) ?? "").trim()
    : null;
  const link = (await linkCell.count())
    ? await linkCell.getAttribute("href")
    : null;
  const type = ((await row.locator("td").nth(1).textContent()) ?? "").trim();
  await page.close();
  return { code, link, type };
}

// A fresh Bangladesh mobile number in local form (01XXXXXXXXX), different for every test.
export const freshPhone = () =>
  `017${String(Math.floor(Math.random() * 1e8)).padStart(8, "0")}`;

export const freshEmail = () =>
  `e2e-${crypto.randomUUID().slice(0, 8)}@example.com`;
