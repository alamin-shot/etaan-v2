import type { Page } from "@playwright/test";

// Opens a page and waits until it is quiet. The home hero's video keeps downloading while it plays
// (D-343), so the network never gets quiet there: the video element, which appears once the page has
// loaded and is idle, is the sign instead.
export async function openPage(page: Page, path: string) {
  if (path !== "/") return page.goto(path, { waitUntil: "networkidle" });
  const response = await page.goto(path);
  await page.locator("main video").waitFor({ state: "attached" });
  return response;
}
