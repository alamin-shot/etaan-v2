import { describe, expect, it } from "vitest";

import { queryFromUrl } from "@/lib/api-proxy/query-from-url";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { isCategoryPath, isSlug } from "@/lib/catalog/is-slug";

describe("/api proxy helpers", () => {
  it("turns repeated keys into arrays and rejects oversized queries", () => {
    expect(
      queryFromUrl(new URLSearchParams("size=M&size=L&locale=en")),
    ).toEqual({
      size: ["M", "L"],
      locale: "en",
    });
    expect(
      queryFromUrl(new URLSearchParams(`q=${"a".repeat(201)}`)),
    ).toBeNull();
    const many = new URLSearchParams(
      Array.from({ length: 31 }, (_, i) => [`k${i}`, "1"]),
    );
    expect(queryFromUrl(many)).toBeNull();
  });

  it("keeps a safe incoming request id and replaces anything else", () => {
    expect(requestIdOf(new Headers({ "x-request-id": "abc-12345678" }))).toBe(
      "abc-12345678",
    );
    expect(requestIdOf(new Headers({ "x-request-id": "<script>" }))).not.toBe(
      "<script>",
    );
  });

  it("accepts only plain slugs and up to 3-segment category paths", () => {
    expect(isSlug("oxford-shirt")).toBe(true);
    for (const bad of ["", "../x", "A", "a b", "a--", "-a", "a/b"])
      expect(isSlug(bad)).toBe(false);
    expect(isCategoryPath("men/shirts")).toBe(true);
    expect(isCategoryPath("a/b/c/d")).toBe(false);
    expect(isCategoryPath("men//shirts")).toBe(false);
  });
});
