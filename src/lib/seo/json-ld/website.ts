import { absoluteUrl } from "./absolute-url";
import { siteConfig } from "@/config/site/site";
import type { Locale } from "@/types/i18n/locale";
import type { JsonLdThing } from "@/types/seo/json-ld";

// WebSite + SearchAction on the home page (D-040): tells search engines how our search URL works.
export function websiteJsonLd(locale: Locale): JsonLdThing {
  return {
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl(`/${locale}`),
    inLanguage: locale,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl(`/${locale}/search`)}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}
