import { absoluteUrl } from "./absolute-url";
import type { BreadcrumbEntry, JsonLdThing } from "@/types/seo/json-ld";

// BreadcrumbList for the same trail the page shows; the current page has no link (D-040).
export function breadcrumbListJsonLd<T extends string>(
  items: readonly BreadcrumbEntry<T>[],
): JsonLdThing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}
