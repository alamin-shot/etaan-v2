import { expect, test } from "@playwright/test";

// D-181, D-238: unknown URLs are real 404s with our page in the server HTML.
for (const path of ["/nope", "/x/y", "/p/no-such", "/c/men/nope"]) {
  test(`${path}: 404 status and the not-found page in the server HTML`, async ({
    request,
  }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(404);
    const html = await response.text();
    expect(html).toContain("Page not found");
    expect(html).toContain('<html lang="en"');
    expect(html).toMatch(/<meta name="robots" content="noindex/);
  });
}

test("/ is the English home page, no language redirect", async ({
  request,
}) => {
  const home = await request.get("/", {
    headers: { "accept-language": "bn-BD,bn;q=0.9" },
    maxRedirects: 0,
  });
  expect(home.status()).toBe(200);
  expect(await home.text()).toContain('<html lang="en"');
});

test("404 page hydrates cleanly with JavaScript", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  const response = await page.goto("/nope", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/nope$/);
  // Chrome logs the document's own 404 status; anything else is a real error.
  const real = errors.filter((e) => !e.includes("status of 404"));
  expect(real).toEqual([]);
});
