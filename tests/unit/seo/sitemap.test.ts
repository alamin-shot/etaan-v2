import { describe, expect, it, vi } from "vitest";

import { buildLlmsTxt } from "@/lib/seo/build-llms-txt";
import { faqPageJsonLd } from "@/lib/seo/json-ld/faq-page";
import { sitemapEntries } from "@/lib/seo/sitemap/sitemap-entries";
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

  it("llms.txt lists the given pages", () => {
    const text = buildLlmsTxt("https://shop.example", "Clothes", [
      { title: "FAQ", url: "https://shop.example/faq", description: "Help" },
    ]);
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
