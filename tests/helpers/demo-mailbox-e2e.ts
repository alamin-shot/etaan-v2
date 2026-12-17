import { expect, type BrowserContext } from "@playwright/test";

// Reads the newest sign-in code of this browser's demo mailbox (D-229, D-240) in a second tab.
export async function latestMailbox(context: BrowserContext) {
  const page = await context.newPage();
  await page.goto("/demo/mailbox");
  const row = page.locator("tbody tr").first();
  await expect(row).toBeVisible();
  const cell = (index: number) => row.locator("td").nth(index).textContent();
  const code = (
    (await row.getByTestId("mailbox-code").textContent()) ?? ""
  ).trim();
  const to = ((await cell(0)) ?? "").trim();
  const type = ((await cell(1)) ?? "").trim();
  await page.close();
  return { code, to, type };
}

// A fresh Bangladesh mobile number in local form (01XXXXXXXXX), different for every test.
export const freshPhone = () =>
  `017${String(Math.floor(Math.random() * 1e8)).padStart(8, "0")}`;

export const freshEmail = () =>
  `e2e-${crypto.randomUUID().slice(0, 8)}@example.com`;
