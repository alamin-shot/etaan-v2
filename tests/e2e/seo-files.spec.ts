import { expect, test } from "@playwright/test";

// robots.txt, sitemap.xml, llms.txt (D-044, D-045, D-142).
test("robots.txt allows the shop, blocks private paths and filter params", async ({
  request,
}) => {
  const res = await request.get("/robots.txt");
  expect(res.status()).toBe(200);
  const text = await res.text();
  expect(text).toContain("Allow: /");
  for (const rule of [
    "/session/",
    "/cart",
    "/checkout",
    "/account",
    "/dev/",
    "/demo/",
    "/*?*sort=*",
    "/*?*view=*",
  ]) {
    expect(text).toContain(`Disallow: ${rule}`);
  }
  expect(text).not.toMatch(/page=/);
  expect(text).toMatch(/Sitemap: .*\/sitemap\.xml/);
});

test("the sitemap index leads to every page, without a language prefix", async ({
  request,
}) => {
  const index = await request.get("/sitemap.xml");
  expect(index.headers()["content-type"]).toContain("xml");
  const files = [
    ...(await index.text()).matchAll(/<loc>[^<]*(\/sitemaps\/[^<]+)<\/loc>/g),
  ].map((match) => match[1] ?? "");
  expect(files).toHaveLength(3);
  const unknown = await request.get("/sitemaps/sitemap/products-9.xml");
  expect(unknown.status()).toBe(404);
  let xml = "";
  for (const file of files) {
    const res = await request.get(file);
    expect(res.status()).toBe(200);
    xml += await res.text();
  }
  expect(xml).toMatch(/<loc>https?:\/\/[^/<]+\/<\/loc>/);
  for (const path of ["/c/sale", "/p/oxford-shirt", "/faq", "/size-guide"]) {
    expect(xml).toMatch(new RegExp(`<loc>https?://[^/<]+${path}</loc>`));
  }
  expect(xml).not.toMatch(/hreflang|\/(en|bn)\//);
  expect(xml).toContain("<lastmod>");
  expect(xml).not.toMatch(/\/dev\/|\/search|\/cart/);
});

test("llms.txt is plain text with the home page", async ({ request }) => {
  const res = await request.get("/llms.txt");
  expect(res.headers()["content-type"]).toContain("text/plain");
  const text = await res.text();
  expect(text.startsWith("# ")).toBe(true);
  expect(text).toMatch(/- \[Home\]\(https?:\/\/[^/)]+\/\)/);
  expect(text).not.toMatch(/\/(en|bn)[/)]/);
  expect(text).toMatch(/\/faq\)/);
});
