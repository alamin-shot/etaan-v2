import "server-only";

import { NextResponse, type NextRequest } from "next/server";

import { oauthGuard } from "@/lib/api-handlers/auth/oauth-guard";
import { oauthRejected } from "@/lib/api-handlers/auth/oauth-rejected";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { authForwardHeaders } from "@/lib/auth/auth-forward-headers";
import { oauthLoginUrl } from "@/lib/auth/oauth-login-url";
import { oauthRedirectOrigin } from "@/lib/auth/oauth-redirect-origin";
import { oauthRedirectUri } from "@/lib/auth/oauth-redirect-uri";
import { setOauthTx } from "@/lib/auth/oauth-tx-cookie";
import { pkceChallenge, randomUrlToken } from "@/lib/auth/pkce";
import { safeReturnTo } from "@/lib/auth/safe-return-to";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { oauthStartResponseSchema } from "@/validations/api/auth/oauth-schemas";

// GET /api/auth/oauth/{p}/start?returnTo= (Part 3 §2, D-243): new state + PKCE pair in the
// `oauth_tx` cookie → the backend builds the provider URL → 302 there. Failure → /login notice.
export async function oauthStart(request: NextRequest, rawProvider: string) {
  const requestId = requestIdOf(request.headers);
  const guard = await oauthGuard(request, rawProvider);
  if (!guard.ok)
    return oauthRejected(guard.status, guard.retryAfter, requestId);
  const { provider } = guard;
  const returnTo = safeReturnTo(request.nextUrl.searchParams.get("returnTo"));
  const state = randomUrlToken();
  const verifier = randomUrlToken();
  const result = await callDataSource(
    {
      method: "POST",
      path: `/auth/oauth/${provider}/start`,
      body: {
        redirectUri: oauthRedirectUri(provider, oauthRedirectOrigin(request)),
        state,
        codeChallenge: pkceChallenge(verifier),
        codeChallengeMethod: "S256",
      },
      headers: authForwardHeaders(request, requestId),
    },
    oauthStartResponseSchema,
  );
  const target = result.ok
    ? result.data.url
    : oauthLoginUrl(returnTo, provider, "oauth");
  const response = NextResponse.redirect(new URL(target, request.url), 302);
  return result.ok
    ? setOauthTx(response, { provider, state, verifier, returnTo })
    : response;
}
