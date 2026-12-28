import { describe, expect, it, vi } from "vitest";

import { breadcrumbListJsonLd } from "@/lib/seo/json-ld/breadcrumb-list";
import { itemListJsonLd } from "@/lib/seo/json-ld/item-list";
import { serializeJsonLd } from "@/lib/seo/json-ld/serialize-json-ld";
import { websiteJsonLd } from "@/lib/seo/json-ld/website";

vi.mock("@/config/env-public", () => ({
  publicEnv: { NEXT_PUBLIC_SITE_URL: "https://shop.example" },
}));

describe("JSON-LD builders (D-040, D-106)", () => {
  it("escapes < so text can never close the script tag", () => {
    const json = serializeJsonLd({ "@type": "Thing", name: "</script><b>" });
    expect(json).not.toContain("<");
    expect(JSON.parse(json)).toEqual({
      "@context": "https://schema.org",
      "@type": "Thing",
      name: "</script><b>",
    });
  });

  it("breadcrumbs: absolute links, the current page without one", () => {
    expect(
      breadcrumbListJsonLd([{ label: "Home", href: "/" }, { label: "Men" }])
        .itemListElement,
    ).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://shop.example/",
      },
      { "@type": "ListItem", position: 2, name: "Men" },
    ]);
  });

  it("item list and website search action", () => {
    const list = itemListJsonLd("Shirts", [
      { name: "Oxford", href: "/p/oxford" },
    ]);
    expect(list.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "Oxford",
        url: "https://shop.example/p/oxford",
      },
    ]);
    expect(websiteJsonLd("Etaan")).toMatchObject({
      url: "https://shop.example/",
      inLanguage: "en",
      potentialAction: {
        target: {
          urlTemplate: "https://shop.example/search?q={search_term_string}",
        },
      },
    });
  });
});
