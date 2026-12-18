import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

// The admin host of the server under test: http://admin.localhost:<same port> (D-147).
export const adminUrl = (baseURL: string | undefined, path = "/") => {
  const url = new URL(path, baseURL);
  url.hostname = "admin.localhost";
  return url.toString();
};

export const DEMO_PASSWORD = "Staff-demo-2026";

// The two-step code shown on the demo panel (mocks only, D-250 Q8).
async function demoCode(page: Page) {
  const text = await page.getByText(/Two-step code: \d{6}/).textContent();
  return /(\d{6})/.exec(text ?? "")?.[1] ?? "";
}

export async function fillPassword(
  page: Page,
  email: string,
  password = DEMO_PASSWORD,
) {
  await page.getByLabel("Work email").fill(email);
  await page
    .getByRole("textbox", { name: "Password", exact: true })
    .fill(password);
  await clickForApi(page, "Sign in", "/api/admin/auth/login");
}

// Under full parallel load the server can take longer than an assertion's 5 s: wait for the
// real answer of the API the button calls, then assert on what it changed.
export async function clickForApi(page: Page, button: string, api: string) {
  await Promise.all([
    page.waitForResponse((res) => new URL(res.url()).pathname === api),
    page.getByRole("button", { name: button }).click(),
  ]);
}

export const verifyCode = (page: Page) =>
  clickForApi(page, "Verify", "/api/admin/auth/verify-2fa");

// From any admin page that sent us to /login: password, then the code → back to returnTo.
export async function staffSignIn(page: Page, email = "owner@staff.test") {
  await expect(
    page.getByRole("heading", { name: "Staff sign-in" }),
  ).toBeVisible();
  const code = await demoCode(page);
  await fillPassword(page, email);
  await expect(
    page.getByRole("heading", { name: "Enter your code" }),
  ).toBeVisible();
  await page.getByLabel("6-digit code").fill(code);
  await verifyCode(page);
  await page.waitForURL((url) => !url.pathname.startsWith("/login"));
  await expect(
    page.getByRole("heading", { level: 1, name: "Overview" }),
  ).toBeVisible();
  await consoleReady(page);
  return code;
}

// The overview HTML shows before its scripts run. Ctrl+K opens the palette only once they do (the
// idle clock starts in the same pass), so a test never acts on a page that cannot answer yet.
async function consoleReady(page: Page) {
  const input = page.getByRole("combobox", { name: "Search admin pages" });
  await expect(async () => {
    await page.keyboard.press("Control+K");
    await expect(input).toBeVisible({ timeout: 1_000 });
  }).toPass();
  await input.press("Escape");
  await expect(input).toBeHidden();
}

// A same-origin fetch from inside the page: Node cannot resolve admin.localhost on every OS, the
// browser can. Returns the status and the body text.
export const pageFetch = (
  page: Page,
  path: string,
  init?: { method: string; body: string },
) =>
  page.evaluate(
    async ([url, options]) => {
      const res = await fetch(
        url,
        options && {
          ...options,
          headers: { "content-type": "application/json" },
        },
      );
      return { status: res.status, text: await res.text() };
    },
    [path, init] as const,
  );
