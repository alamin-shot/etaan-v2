import { describe, expect, it } from "vitest";

import { oauthOutcome } from "@/lib/api-handlers/auth/oauth-outcome";
import { oauthLoginUrl } from "@/lib/auth/oauth-login-url";
import { oauthStartHref } from "@/lib/auth/oauth-start-href";
import { parseOauthNotice } from "@/lib/auth/parse-oauth-notice";
import { pkceChallenge, randomUrlToken } from "@/lib/auth/pkce";

describe("OAuth helpers (D-243)", () => {
  it("PKCE: 43-character tokens and the RFC 7636 S256 example", () => {
    expect(randomUrlToken()).toMatch(/^[\w-]{43}$/);
    expect(pkceChallenge("dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk")).toBe(
      "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM",
    );
  });

  it("start links carry only a safe returnTo", () => {
    expect(oauthStartHref("google")).toBe("/api/auth/oauth/google/start");
    expect(oauthStartHref("google", "/c/men?sort=new")).toBe(
      "/api/auth/oauth/google/start?returnTo=%2Fc%2Fmen%3Fsort%3Dnew",
    );
    expect(oauthStartHref("facebook", "https://evil.example")).toBe(
      "/api/auth/oauth/facebook/start",
    );
  });

  it("login URLs: notice only on failure, returnTo kept", () => {
    expect(oauthLoginUrl("/", "google")).toBe("/login");
    expect(oauthLoginUrl("/cart", "google", "oauth-unverified")).toBe(
      "/login?returnTo=%2Fcart&error=oauth-unverified&provider=google",
    );
  });

  it("only known errors and providers become a notice", () => {
    expect(parseOauthNotice("oauth-no-email", "facebook")).toEqual({
      error: "oauth-no-email",
      provider: "facebook",
    });
    expect(parseOauthNotice("hacked", "google")).toBeNull();
    expect(parseOauthNotice("oauth", "twitter")).toBeNull();
    expect(oauthOutcome("OAUTH_EMAIL_UNVERIFIED")).toBe("oauth-unverified");
    expect(oauthOutcome("UNAVAILABLE")).toBe("oauth");
  });
});
