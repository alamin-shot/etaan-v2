import { describe, expect, it } from "vitest";

import { errorCode, post } from "../../helpers/mock-auth";
import { testRouter } from "../../helpers/mock-router";
import { pkceChallenge, randomUrlToken } from "@/lib/auth/pkce";

const redirectUri = "https://etaan.test/api/auth/oauth/google/callback";

// One trip through the demo provider: start → choices → a code for `choice`.
async function codeFor(provider: "google" | "facebook", choice: string) {
  const state = randomUrlToken();
  const verifier = randomUrlToken();
  const codeChallenge = pkceChallenge(verifier);
  const start = await post(`/auth/oauth/${provider}/start`, {
    redirectUri,
    state,
    codeChallenge,
    codeChallengeMethod: "S256",
  });
  const { url } = (start.body as { data: { url: string } }).data;
  expect(url).toMatch(new RegExp(`^/demo/oauth/${provider}\\?`));
  const query = Object.fromEntries(new URL(url, "https://x").searchParams);
  const page = await testRouter({
    method: "GET",
    path: `/demo/oauth/${provider}`,
    query,
  });
  const data = (
    page.body as { data: { choices: { choice: string; href: string }[] } }
  ).data;
  const href = new URL(
    data.choices.find((c) => c.choice === choice)?.href ?? "",
  );
  expect(href.searchParams.get("state")).toBe(state);
  return { code: href.searchParams.get("code") ?? "", verifier };
}

const finish = (provider: string, code: string, codeVerifier: string) =>
  post(`/auth/oauth/${provider}/callback`, { code, codeVerifier, redirectUri });
const dataOf = (body: unknown) =>
  (body as { data: { isNew: boolean; user: { id: string; email: string } } })
    .data;

describe("mock Google/Facebook sign-in (D-243)", () => {
  it("a verified email matching an account signs in to it (adds the provider)", async () => {
    const { code, verifier } = await codeFor("google", "verified");
    const res = await finish("google", code, verifier);
    expect(res.status).toBe(200);
    expect(dataOf(res.body)).toMatchObject({
      isNew: false,
      user: { id: "u_demo_email" },
    });
  });

  it("a new verified email creates the account once, then signs in to it", async () => {
    const first = await codeFor("facebook", "verified");
    const created = dataOf(
      (await finish("facebook", first.code, first.verifier)).body,
    );
    const second = await codeFor("facebook", "verified");
    const again = dataOf(
      (await finish("facebook", second.code, second.verifier)).body,
    );
    expect(again).toMatchObject({
      isNew: false,
      user: { id: created.user.id },
    });
  });

  it("unverified or no email is refused", async () => {
    const a = await codeFor("google", "unverified");
    expect(errorCode((await finish("google", a.code, a.verifier)).body)).toBe(
      "OAUTH_EMAIL_UNVERIFIED",
    );
    const b = await codeFor("facebook", "no-email");
    expect(errorCode((await finish("facebook", b.code, b.verifier)).body)).toBe(
      "OAUTH_NO_EMAIL",
    );
  });

  it("a code needs its own verifier and provider, and works once", async () => {
    const a = await codeFor("google", "verified");
    expect((await finish("google", a.code, randomUrlToken())).status).toBe(400);
    const b = await codeFor("google", "verified");
    expect((await finish("facebook", b.code, b.verifier)).status).toBe(400);
    const c = await codeFor("google", "verified");
    expect((await finish("google", c.code, c.verifier)).status).toBe(200);
    expect((await finish("google", c.code, c.verifier)).status).toBe(400);
  });
});
