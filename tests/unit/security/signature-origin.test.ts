import { createHmac } from "node:crypto";

import { describe, expect, it, vi } from "vitest";

import { hashKey } from "@/lib/security/hash-key";
import { isSameOrigin } from "@/lib/security/is-same-origin";
import { verifySignature } from "@/lib/security/verify-signature";

vi.mock("server-only", () => ({}));

const SECRET = "s".repeat(32);
const NOW = Date.parse("2026-12-06T06:00:00Z");
const ts = String(NOW / 1000);
const body = '{"tags":["nav"]}';
const sign = (stamp: string, raw: string) =>
  `sha256=${createHmac("sha256", SECRET).update(`${stamp}.${raw}`).digest("hex")}`;

describe("signed revalidate requests (D-153)", () => {
  it("accepts a correct signature within ±5 minutes", () => {
    expect(verifySignature(SECRET, ts, body, sign(ts, body), NOW)).toBe(true);
    expect(
      verifySignature(SECRET, ts, body, sign(ts, body), NOW + 299_000),
    ).toBe(true);
  });

  it("rejects old timestamps, changed bodies, other secrets and junk", () => {
    expect(
      verifySignature(SECRET, ts, body, sign(ts, body), NOW + 301_000),
    ).toBe(false);
    expect(
      verifySignature(SECRET, ts, '{"tags":["home"]}', sign(ts, body), NOW),
    ).toBe(false);
    expect(verifySignature("x".repeat(32), ts, body, sign(ts, body), NOW)).toBe(
      false,
    );
    expect(verifySignature(SECRET, null, body, sign(ts, body), NOW)).toBe(
      false,
    );
    expect(verifySignature(SECRET, ts, body, "sha256=zz", NOW)).toBe(false);
  });
});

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
