import { describe, expect, it } from "vitest";

import { parseSearchText } from "@/lib/params/search/parse-search-text";
import { searchUrl } from "@/lib/params/search/search-url";

describe("search text in the URL (D-217)", () => {
  it("trims, joins spaces and cuts long text", () => {
    expect(parseSearchText({ q: "  blue   jeans " })).toBe("blue jeans");
    expect(parseSearchText({ q: "x".repeat(300) })).toHaveLength(100);
    expect(parseSearchText({ q: ["শার্ট", "other"] })).toBe("শার্ট");
  });

  it("ignores missing and one-letter text", () => {
    for (const raw of [{}, { q: "" }, { q: " a " }]) {
      expect(parseSearchText(raw)).toBeUndefined();
    }
  });

  it("builds an encoded URL", () => {
    expect(searchUrl("en", "a&b c")).toBe("/en/search?q=a%26b+c");
    expect(searchUrl("bn")).toBe("/bn/search");
  });
});
