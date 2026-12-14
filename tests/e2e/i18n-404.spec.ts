import { expect, test } from "@playwright/test";

// D-071, D-181, D-208: language redirect on `/`; unknown URLs are real 404s with our page in the HTML.
test("/ redirects by Accept-Language (bn) and defaults to en", async ({
  request,
}) => {
  const bn = await request.get("/", {
    headers: { "accept-language": "bn-BD,bn;q=0.9" },
    maxRedirects: 0,
  });
  expect(bn.status()).toBe(307);
  expect(bn.headers()["location"]).toMatch(/\/bn$/);
  expect(bn.headers()["vary"]).toContain("Accept-Language");
  const other = await request.get("/", {
    headers: { "accept-language": "fr" },
    maxRedirects: 0,
  });
  expect(other.headers()["location"]).toMatch(/\/en$/);
});

for (const [path, heading] of [
  ["/en/nope", "Page not found"],
  ["/bn/x/y", "পেজটি পাওয়া যায়নি"],
] as const) {
  test(`${path}: 404 status and the not-found page in the server HTML`, async ({
    request,
  }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(404);
    const html = await response.text();
    expect(html).toContain(heading);
    expect(html).toMatch(/<meta name="robots" content="noindex/);
  });
}

test("404 page hydrates cleanly with JavaScript", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  const response = await page.goto("/en/nope", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/en\/nope$/);
  // Chrome logs the document's own 404 status; anything else is a real error.
  const real = errors.filter((e) => !e.includes("status of 404"));
  expect(real).toEqual([]);
});
