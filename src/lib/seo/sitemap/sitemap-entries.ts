import type { MetadataRoute } from "next";
import { LOCALES } from "@/constants/locales";
import { absoluteUrl } from "@/lib/seo/json-ld/absolute-url";

// One page ("/c/men") → one entry per language, each listing both languages (hreflang).
export function sitemapEntries(
  path: string,
  lastModified?: string,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    LOCALES.map((locale) => [locale, absoluteUrl(`/${locale}${path}`)]),
  );
  return LOCALES.map((locale) => ({
    url: absoluteUrl(`/${locale}${path}`),
    ...(lastModified && { lastModified }),
    alternates: { languages },
  }));
}
