import { describe, expect, it, vi } from "vitest";

import { buildLlmsTxt } from "@/lib/seo/build-llms-txt";
import { faqPageJsonLd } from "@/lib/seo/json-ld/faq-page";
import { sitemapEntries } from "@/lib/seo/sitemap/sitemap-entries";
import { sitemapFile } from "@/lib/seo/sitemap/sitemap-file";
import { sitemapFileXml } from "@/lib/seo/sitemap/sitemap-file-xml";
import { sitemapIds } from "@/lib/seo/sitemap/sitemap-ids";
import { sitemapIndexXml } from "@/lib/seo/sitemap/sitemap-index-xml";

vi.mock("@/config/env-public", () => ({
  publicEnv: { NEXT_PUBLIC_SITE_URL: "https://shop.example" },
}));

describe("sitemap, llms.txt and FAQ builders", () => {
  it("one entry per page with the date, no hreflang (D-238)", () => {
    expect(sitemapEntries("/c/sale", "2026-12-01T10:00:00+06:00")).toEqual([
      {
        url: "https://shop.example/c/sale",
        lastModified: "2026-12-01T10:00:00+06:00",
      },
    ]);
    expect(sitemapEntries("")).toEqual([{ url: "https://shop.example/" }]);
  });

  it("the index points to every file", () => {
    expect(sitemapIndexXml(["pages", "products-0"])).toContain(
      "<loc>https://shop.example/sitemaps/sitemap/products-0.xml</loc>",
    );
  });

  it("one file as XML, with the date where there is one", () => {
    const xml = sitemapFileXml([
      { url: "https://shop.example/faq", lastModified: "2026-12-01" },
      { url: "https://shop.example/" },
    ]);
    expect(xml).toContain("<loc>https://shop.example/faq</loc>");
    expect(xml.match(/<lastmod>/g)).toHaveLength(1);
  });

  it("products are split over files; an outage leaves a short file", async () => {
    const source = {
      products: async () => [{ slug: "shirt", updatedAt: "2026-12-01" }],
      categories: async () => null,
      collections: async () => null,
      pages: async () => null,
    };
    expect(sitemapIds(5001)).toEqual([
      "pages",
      "categories",
      "products-0",
      "products-1",
    ]);
    expect(await sitemapFile("products-0", source)).toHaveLength(1);
    expect(await sitemapFile("products-1", source)).toEqual([]);
    expect(await sitemapFile("categories", source)).toEqual([]);
    expect(await sitemapFile("pages", source)).toHaveLength(2);
  });

  it("llms.txt lists the given pages", () => {
    const text = buildLlmsTxt(
      { name: "Etaan", url: "https://shop.example" },
      "Clothes",
      [{ title: "FAQ", url: "https://shop.example/faq", description: "Help" }],
    );
    expect(text).toContain("- [FAQ](https://shop.example/faq): Help");
  });

  it("FAQPage has a question and answer pair per item", () => {
    const faq = [{ anchorId: "a", question: "Q?", answer: "A." }];
    expect(faqPageJsonLd(faq).mainEntity).toEqual([
      {
        "@type": "Question",
        name: "Q?",
        acceptedAnswer: { "@type": "Answer", text: "A." },
      },
    ]);
  });
});
