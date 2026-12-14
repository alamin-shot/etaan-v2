import { describe, expect, it } from "vitest";

import { buildMetadata } from "@/lib/seo/build-metadata";

describe("buildMetadata", () => {
  it("sets the clean canonical and hreflang en/bn/x-default", () => {
    const meta = buildMetadata({
      locale: "bn",
      path: "/faq",
      title: "FAQ",
      description: "d",
    });
    expect(meta.alternates?.canonical).toBe("/bn/faq");
    expect(meta.alternates?.languages).toEqual({
      en: "/en/faq",
      bn: "/bn/faq",
      "x-default": "/en/faq",
    });
    expect(meta.title).toBe("FAQ");
    expect(meta.openGraph).toMatchObject({
      locale: "bn_BD",
      url: "/bn/faq",
      siteName: "Brand",
    });
    expect(meta.robots).toBeUndefined();
  });

  it("noindex keeps follow (D-042); no title falls back to the layout default", () => {
    const meta = buildMetadata({
      locale: "en",
      path: "/cart",
      description: "d",
      noindex: true,
    });
    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.title).toBeUndefined();
  });
});
