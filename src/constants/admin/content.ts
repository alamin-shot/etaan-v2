// Content (BACKEND-ADMIN §10).
export const CONTENT_LIMITS = {
  sections: 20,
  tiles: 12,
  tabs: 6,
  title: 120,
  label: 40,
  messages: 5,
  message: 120,
  pageTitle: 120,
  description: 300,
  faq: 100,
  question: 200,
  answer: 2000,
  /** One page's texts as JSON. */
  bodyBytes: 262_144,
  railMax: 24,
} as const;

// A person who knows the law must check these (§17.7).
export const LEGAL_PAGES = ["returns-policy", "privacy", "terms"] as const;

export const SECTION_TYPES = [
  "heroBanner",
  "promoBanner",
  "tileGrid",
  "productRail",
  "tabbedRail",
] as const;

// Where a link in a text may lead; everything else is refused (javascript: and data: above all).
export const SAFE_HREF =
  /^(?:\/(?!\/)[^\s]*|https:\/\/[^\s]+|mailto:[^\s]+|tel:\+?[\d-]+)$/;
