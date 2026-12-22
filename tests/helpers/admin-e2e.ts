import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

import { live } from "./live";

// An admin page of the server under test (D-269): "/" is /admin, "/products" is /admin/products;
// a path that already starts with /admin is kept.
export const adminUrl = (baseURL: string | undefined, path = "/") => {
  const full = /^\/admin(?:[/?]|$)/.test(path)
    ? path
    : `/admin${path.startsWith("/?") || path === "/" ? path.slice(1) : path}`;
  return new URL(full, baseURL).toString();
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
  await clickForApi(page, "Sign in", "/admin/api/auth/login");
}

// Under full parallel load the server can take longer than an assertion's 5 s: wait for the
// real answer of the API the button calls, then assert on what it changed.
export async function clickForApi(page: Page, button: string, api: string) {
  const press = await live(page.getByRole("button", { name: button }));
  await Promise.all([
    page.waitForResponse((res) => new URL(res.url()).pathname === api),
    press.click(),
  ]);
}

export const verifyCode = (page: Page) =>
  clickForApi(page, "Verify", "/admin/api/auth/verify-2fa");

// From any admin page that sent us to /admin/login: password, then the code → back to returnTo.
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
  await page.waitForURL((url) => !url.pathname.startsWith("/admin/login"));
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

// A same-origin fetch from inside the page, so the staff cookies (Path=/admin) go with it.
// Returns the status and the body text.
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
