import { describe, expect, it } from "vitest";

import { classifyPath } from "@/lib/routing/classify-path";
import { matchRoutePattern } from "@/lib/routing/match-route-pattern";

describe("matchRoutePattern", () => {
  it("matches fixed, :param, * and (a|b) tokens", () => {
    expect(matchRoutePattern("", "")).toBe(true);
    expect(matchRoutePattern("p/linen-shirt", "p/:slug")).toBe(true);
    expect(matchRoutePattern("p", "p/:slug")).toBe(false);
    expect(matchRoutePattern("p/a/b", "p/:slug")).toBe(false);
    expect(matchRoutePattern("c/men/shirts", "c/*")).toBe(true);
    expect(matchRoutePattern("c", "c/*")).toBe(false);
    expect(
      matchRoutePattern(
        "checkout/payment",
        "checkout/(address|payment|review)",
      ),
    ).toBe(true);
    expect(
      matchRoutePattern("checkout/pay", "checkout/(address|payment|review)"),
    ).toBe(false);
  });
});

describe("classifyPath", () => {
  it.each([
    ["/", "known"],
    ["/c/men", "known"],
    ["/c/men/", "known"],
    ["/track", "known"],
    ["/checkout/review", "known"],
    ["/checkout/delivery", "unknown"],
    ["/dev/ui", "known"],
    ["/faq", "known"],
    ["/nope", "unknown"],
    ["/p", "unknown"],
    ["/en/c/men", "unknown"],
    ["/fr/c/men", "unknown"],
    ["/icon.png", "root"],
    ["/brand/logo-black.png", "root"],
    ["/video/home-hero-1-tall.av1.mp4", "root"],
    ["/sitemaps/sitemap/products-9.xml", "unknown"],
    ["/api/cart", "unknown"],
    ["/bff/cart", "unknown"],
    ["/revalidate", "unknown"],
    ["/newsletter/subscribe", "unknown"],
    ["/checkout/start", "unknown"],
    ["/mock/products/shirt-navy-front.webp", "root"],
  ])("%s → %s", (path, expected) => {
    expect(classifyPath(path)).toBe(expected);
  });
});
