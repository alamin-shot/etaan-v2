import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

import { oauthRedirectOrigin } from "@/lib/auth/oauth-redirect-origin";

vi.mock("@/config/env", () => ({
  env: {
    SHOP_HOST: "shop.etaan.test",
    VERCEL_URL: "etaan-abc123-team.vercel.app",
    VERCEL_BRANCH_URL: "etaan-git-main-team.vercel.app",
  },
}));
vi.mock("@/config/env-public", () => ({
  publicEnv: { NEXT_PUBLIC_SITE_URL: "https://www.etaan.test" },
}));

const start = (host: string) =>
  new NextRequest(`https://${host}/api/auth/oauth/google/start`, {
    headers: { host },
  });

describe("oauthRedirectOrigin (D-246)", () => {
  it("uses the request's host when it is SHOP_HOST or this deployment's own host", () => {
    expect(oauthRedirectOrigin(start("shop.etaan.test"))).toBe(
      "https://shop.etaan.test",
    );
    expect(oauthRedirectOrigin(start("etaan-abc123-team.vercel.app"))).toBe(
      "https://etaan-abc123-team.vercel.app",
    );
    expect(oauthRedirectOrigin(start("ETAAN-GIT-MAIN-TEAM.vercel.app"))).toBe(
      "https://etaan-git-main-team.vercel.app",
    );
  });

  it("a faked Host header falls back to the site URL (exact match, no wildcards)", () => {
    for (const host of [
      "evil.example",
      "other-project.vercel.app",
      "shop.etaan.test.evil.example",
      "evil-shop.etaan.test",
      "shop.etaan.test:8443",
    ]) {
      expect(oauthRedirectOrigin(start(host))).toBe("https://www.etaan.test");
    }
  });
});
