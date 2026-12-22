import { afterEach, describe, expect, it, vi } from "vitest";

import { ownPageUrl } from "@/lib/proxy/own-page-url";

afterEach(() => vi.unstubAllEnvs());

// The proxy fetches our own 404 and 403 pages (D-181); nginx in front must not break that (D-303).
describe("own page address", () => {
  it("is http on our own server, even when the visitor used https", () => {
    vi.stubEnv("VERCEL_ENV", "");
    const url = ownPageUrl(
      "/page-not-found",
      "https://localhost:3000/nope?a=1",
    );
    expect(url.href).toBe("http://localhost:3000/page-not-found");
  });

  it("stays the public https address on Vercel", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    const url = ownPageUrl("/forbidden", "https://shop.example.com/account");
    expect(url.href).toBe("https://shop.example.com/forbidden");
  });
});
