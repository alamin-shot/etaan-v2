import type { MockContentPage } from "@/types/mocks/catalog";

// Content pages the mock serves at GET /content/pages/{slug}; slugs = the storefront routes in
// route-patterns.ts. The text is generated sample text.
export const MOCK_CONTENT_PAGES: MockContentPage[] = [
  { slug: "about", title: { en: "About us", bn: "আমাদের সম্পর্কে" } },
  {
    slug: "shipping",
    title: { en: "Shipping and delivery", bn: "শিপিং ও ডেলিভারি" },
  },
  {
    slug: "returns-policy",
    title: { en: "Returns and exchanges", bn: "রিটার্ন ও এক্সচেঞ্জ" },
  },
  { slug: "privacy", title: { en: "Privacy policy", bn: "প্রাইভেসি পলিসি" } },
  { slug: "terms", title: { en: "Terms and conditions", bn: "শর্তাবলি" } },
  { slug: "contact", title: { en: "Contact us", bn: "যোগাযোগ" } },
  {
    slug: "faq",
    title: { en: "Help and FAQ", bn: "সাহায্য ও প্রশ্নোত্তর" },
    faq: true,
  },
];

export const SAMPLE_UPDATED_AT = "2026-12-01T10:00:00+06:00";
