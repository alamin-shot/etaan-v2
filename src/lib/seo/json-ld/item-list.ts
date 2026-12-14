import { absoluteUrl } from "./absolute-url";
import type { JsonLdThing } from "@/types/seo/json-ld";

// ItemList of the product links shown on a listing page (first page only, like the HTML).
export function itemListJsonLd(
  name: string,
  links: readonly { name: string; href: string }[],
): JsonLdThing {
  return {
    "@type": "ItemList",
    name,
    itemListElement: links.map((link, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: link.name,
      url: absoluteUrl(link.href),
    })),
  };
}
