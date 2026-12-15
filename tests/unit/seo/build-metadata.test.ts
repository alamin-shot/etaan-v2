import { describe, expect, it } from "vitest";

import { buildMetadata } from "@/lib/seo/build-metadata";

describe("buildMetadata", () => {
  it("sets the clean canonical, no hreflang (English only, D-238)", () => {
    const meta = buildMetadata({
      path: "/faq",
      title: "FAQ",
      description: "d",
    });
    expect(meta.alternates).toEqual({ canonical: "/faq" });
    expect(meta.title).toBe("FAQ");
    expect(meta.openGraph).toMatchObject({
      locale: "en_BD",
      url: "/faq",
      siteName: "Brand",
    });
    expect(meta.robots).toBeUndefined();
  });

  it("the home page canonical is /", () => {
    const meta = buildMetadata({ path: "", description: "d" });
    expect(meta.alternates?.canonical).toBe("/");
  });

  it("noindex keeps follow (D-042); no title falls back to the layout default", () => {
    const meta = buildMetadata({
      path: "/cart",
      description: "d",
      noindex: true,
    });
    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.title).toBeUndefined();
  });
});
