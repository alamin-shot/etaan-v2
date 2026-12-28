import { describe, expect, it, vi } from "vitest";

import { buildMetadata } from "@/lib/seo/build-metadata";

vi.mock("@/services/content/get-brand", () => ({
  getBrand: async () => ({ name: "Etaan", logo: null, icon: null }),
}));

describe("buildMetadata", () => {
  it("sets the clean canonical, no hreflang (English only, D-238)", async () => {
    const meta = await buildMetadata({
      path: "/faq",
      title: "FAQ",
      description: "d",
    });
    expect(meta.alternates).toEqual({ canonical: "/faq" });
    expect(meta.title).toBe("FAQ");
    expect(meta.openGraph).toMatchObject({
      locale: "en_BD",
      url: "/faq",
      siteName: "Etaan",
    });
    expect(meta.robots).toBeUndefined();
  });

  it("the home page canonical is /", async () => {
    const meta = await buildMetadata({ path: "", description: "d" });
    expect(meta.alternates?.canonical).toBe("/");
  });

  it("noindex keeps follow (D-042); no title falls back to the layout default", async () => {
    const meta = await buildMetadata({
      path: "/cart",
      description: "d",
      noindex: true,
    });
    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.title).toBeUndefined();
  });
});
