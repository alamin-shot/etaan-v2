// Signs in as the demo owner on a local mock server; returns the Cookie header for Lighthouse.
export async function staffCookie(chromium, base) {
  const browser = await chromium.launch({ timeout: 30_000 });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(30_000);
    await page.goto(`${base}/admin/login`, { waitUntil: "networkidle" });
    const hint = await page.getByText(/Two-step code: \d{6}/).textContent();
    const code = /\d{6}/.exec(hint ?? "")?.[0] ?? "";
    await page.getByLabel("Work email").fill("owner@staff.test");
    await page
      .getByRole("textbox", { name: "Password", exact: true })
      .fill("Staff-demo-2026");
    await page.getByRole("button", { name: "Sign in" }).click();
    await page.getByLabel("6-digit code").fill(code);
    await page.getByRole("button", { name: "Verify" }).click();
    await page.waitForURL((url) => !url.pathname.startsWith("/admin/login"));
    const cookies = await page.context().cookies(`${base}/admin`);
    return cookies.map(({ name, value }) => `${name}=${value}`).join("; ");
  } finally {
    await browser.close();
  }
}
