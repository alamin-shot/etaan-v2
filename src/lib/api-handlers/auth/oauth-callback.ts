import "server-only";

import { NextResponse, type NextRequest } from "next/server";

import { oauthGuard } from "@/lib/api-handlers/auth/oauth-guard";
import { oauthOutcome } from "@/lib/api-handlers/auth/oauth-outcome";
import { oauthRejected } from "@/lib/api-handlers/auth/oauth-rejected";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { authForwardHeaders } from "@/lib/auth/auth-forward-headers";
import { oauthLoginUrl } from "@/lib/auth/oauth-login-url";
import { oauthRedirectOrigin } from "@/lib/auth/oauth-redirect-origin";
import { oauthRedirectUri } from "@/lib/auth/oauth-redirect-uri";
import { clearOauthTx, readOauthTx } from "@/lib/auth/oauth-tx-cookie";
import { setAuthCookies } from "@/lib/auth/set-auth-cookies";
import { safeReturnTo } from "@/lib/auth/safe-return-to";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { backendLoginResponseSchema } from "@/validations/api/auth/token-schemas";

// GET /api/auth/oauth/{p}/callback?code&state (Part 3 §2, D-243). `state` must match our cookie
// (stops forged sign-ins); the backend swaps the code + PKCE verifier for the sign-in. The cookie
// is cleared every time. Success → cookies + 303 to the checked returnTo.
export async function oauthCallback(request: NextRequest, rawProvider: string) {
  const requestId = requestIdOf(request.headers);
  const guard = await oauthGuard(request, rawProvider);
  if (!guard.ok)
    return oauthRejected(guard.status, guard.retryAfter, requestId);
  const { provider } = guard;
  const query = request.nextUrl.searchParams;
  const tx = readOauthTx(request);
  const go = (path: string) =>
    clearOauthTx(NextResponse.redirect(new URL(path, request.url), 303));
  if (!tx || tx.provider !== provider || tx.state !== query.get("state")) {
    return go(oauthLoginUrl("/", provider, "oauth"));
  }
  const returnTo = safeReturnTo(tx.returnTo);
  const code = query.get("code");
  if (query.get("error") || !code) {
    return go(oauthLoginUrl(returnTo, provider, code ? "oauth" : undefined));
  }
  const result = await callDataSource(
    {
      method: "POST",
      path: `/auth/oauth/${provider}/callback`,
      body: {
        code,
        codeVerifier: tx.verifier,
        redirectUri: oauthRedirectUri(provider, oauthRedirectOrigin(request)),
      },
      headers: authForwardHeaders(request, requestId),
    },
    backendLoginResponseSchema,
  );
  if (!result.ok) {
    return go(
      oauthLoginUrl(returnTo, provider, oauthOutcome(result.error.code)),
    );
  }
  return setAuthCookies(go(returnTo), result.data.tokens);
}
