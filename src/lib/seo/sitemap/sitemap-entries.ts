import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/json-ld/absolute-url";

// One page ("/c/men") → one sitemap entry (English only, no hreflang: D-238).
export function sitemapEntries(
  path: string,
  lastModified?: string,
): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl(path || "/"), ...(lastModified && { lastModified }) },
  ];
}
