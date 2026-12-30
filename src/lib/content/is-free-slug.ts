import { STOREFRONT_ROUTE_PATTERNS } from "@/config/routes/route-patterns";

const TAKEN = new Set([
  ...STOREFRONT_ROUTE_PATTERNS.map((pattern) => pattern.split("/")[0]),
  "admin",
  "api",
  "en",
  "bn",
  "media",
  "mock",
  "video",
  "page-not-found",
]);

// May a new page have this address, or does the shop use it for something else?
export const isFreeSlug = (slug: string) => !TAKEN.has(slug);
