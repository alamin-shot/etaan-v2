import { describe, expect, it } from "vitest";

import { contentSecurityPolicy } from "@/config/next/csp";
import { securityHeaders } from "@/config/next/security-headers";

const directive = (name: string) =>
  contentSecurityPolicy
    .split("; ")
    .find((part) => part.startsWith(`${name} `))
    ?.split(" ")
    .slice(1);

describe("storefront CSP (D-086 option A)", () => {
  it("is sent as a header on every storefront response", () => {
    expect(securityHeaders).toContainEqual({
      key: "Content-Security-Policy",
      value: contentSecurityPolicy,
    });
  });

  it("has the strict directives", () => {
    expect(directive("object-src")).toEqual(["'none'"]);
    expect(directive("base-uri")).toEqual(["'self'"]);
    expect(directive("frame-ancestors")).toEqual(["'none'"]);
    expect(directive("default-src")).toEqual(["'self'"]);
    expect(directive("form-action")).toEqual([
      "'self'",
      "https://sandbox.sslcommerz.com",
      "https://securepay.sslcommerz.com",
    ]);
  });

  it("outside next dev: no eval, no websocket, never a bare wildcard", () => {
    expect(directive("script-src")).not.toContain("'unsafe-eval'");
    expect(directive("connect-src")).not.toContain("ws:");
    for (const part of contentSecurityPolicy.split("; ")) {
      expect(part.split(" ").slice(1)).not.toContain("*");
    }
  });
});
