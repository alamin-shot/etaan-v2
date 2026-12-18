import type { MockContentPage } from "@/types/mocks/catalog-content";

// Content pages the mock serves at GET /content/pages/{slug}; slugs = the storefront routes in
// route-patterns.ts. The text is generated sample text.
export const MOCK_CONTENT_PAGES: MockContentPage[] = [
  { slug: "about", title: "About us" },
  {
    slug: "shipping",
    title: "Shipping and delivery",
  },
  {
    slug: "returns-policy",
    title: "Returns and exchanges",
  },
  { slug: "privacy", title: "Privacy policy" },
  { slug: "terms", title: "Terms and conditions" },
  { slug: "contact", title: "Contact us" },
  {
    slug: "faq",
    title: "Help and FAQ",
    faq: true,
  },
];

export const SAMPLE_UPDATED_AT = "2026-12-01T10:00:00+06:00";
