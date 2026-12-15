import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import {
  legacyLocaleRedirect,
  legacyLocaleTarget,
} from "@/lib/proxy/legacy-locale-redirect";

const redirectOf = (url: string) =>
  legacyLocaleRedirect(new NextRequest(new URL(url, "https://shop.example")));

// Old /en and /bn URLs → the same page without the prefix, 308, query kept (D-238).
describe("legacy language redirects", () => {
  it.each([
    ["/en", "/"],
    ["/bn", "/"],
    ["/en/", "/"],
    ["/bn/c/men/shirts", "/c/men/shirts"],
    ["/en/p/oxford-shirt", "/p/oxford-shirt"],
    ["/en/nope", "/nope"],
  ])("%s → %s", (from, to) => {
    expect(legacyLocaleTarget(from)).toBe(to);
  });

  it.each(["/", "/c/men", "/english", "/bng/x", "/search", "/p/en"])(
    "%s is not an old URL",
    (path) => {
      expect(legacyLocaleTarget(path)).toBeNull();
      expect(redirectOf(path)).toBeNull();
    },
  );

  it("answers 308 and keeps the query string", () => {
    const res = redirectOf("/bn/c/men?size=M&colour=navy,black&page=2");
    expect(res?.status).toBe(308);
    expect(res?.headers.get("location")).toBe(
      "https://shop.example/c/men?size=M&colour=navy,black&page=2",
    );
  });

  it("sends the bare prefix with a query to the home page", () => {
    expect(redirectOf("/en?utm_source=x")?.headers.get("location")).toBe(
      "https://shop.example/?utm_source=x",
    );
  });
});
