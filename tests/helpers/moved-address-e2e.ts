import { expect, type Page } from "@playwright/test";

// A product or category got a new web address (D-299): its old page sends visitors on at once, and
// within seconds the old address itself answers 308.
export async function expectMoved(page: Page, former: string, now: string) {
  await page.goto(former);
  await page.waitForURL(`**${now}`);
  const answer = async () => {
    const res = await page.request.get(former, { maxRedirects: 0 });
    return `${res.status()} ${res.headers().location ?? ""}`;
  };
  await expect
    .poll(answer, { timeout: 15_000 })
    .toMatch(new RegExp(`^308 .*${now}$`));
}
