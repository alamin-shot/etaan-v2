import "server-only";

import type { NextRequest } from "next/server";

import { AUTH_COOKIE } from "@/constants/auth/cookie-names";
import { CART_SESSION_HEADER } from "@/constants/cart/cart";
import { accessTokenOf } from "@/lib/api-handlers/account/access-token-of";
import { authForwardHeaders } from "@/lib/auth/auth-forward-headers";

// Headers of a bag or checkout call: the cart id plus the customer's token when signed in (L6).
// A session that needs renewing gets the 401 first (the client refreshes and replays, §12), so a
// signed-in customer's items never land in the device's guest bag.
export function cartHeaders(
  request: NextRequest,
  requestId: string,
  session: string | null,
) {
  const access = accessTokenOf(request, requestId);
  if (!access.ok && request.cookies.has(AUTH_COOKIE.expiry)) return access;
  return {
    ok: true as const,
    signedIn: access.ok,
    headers: {
      ...authForwardHeaders(request, requestId),
      ...(session && { [CART_SESSION_HEADER]: session }),
      ...(access.ok && { authorization: `Bearer ${access.token}` }),
    },
  };
}
