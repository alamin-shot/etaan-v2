import { describe, expect, it, vi } from "vitest";

import { hashKey } from "@/lib/security/hash-key";
import { isSameOrigin } from "@/lib/security/is-same-origin";

vi.mock("server-only", () => ({}));

describe("origin check and private keys", () => {
  it("accepts only our shop host, or same-origin fetch metadata", () => {
    const h = (init: Record<string, string>) =>
      new Headers({ host: "localhost:3000", ...init });
    expect(isSameOrigin(h({ origin: "http://localhost:3000" }))).toBe(true);
    expect(isSameOrigin(h({ origin: "https://evil.example" }))).toBe(false);
    expect(isSameOrigin(h({ origin: "null" }))).toBe(false);
    expect(isSameOrigin(h({ "sec-fetch-site": "same-origin" }))).toBe(true);
    expect(isSameOrigin(h({ "sec-fetch-site": "cross-site" }))).toBe(false);
    expect(isSameOrigin(h({}))).toBe(false);
  });

  it("hashes emails case-insensitively so keys hold no personal data", async () => {
    const a = await hashKey(" Rifat@Example.com ");
    expect(a).toBe(await hashKey("rifat@example.com"));
    expect(a).toMatch(/^[0-9a-f]{64}$/);
  });
});
