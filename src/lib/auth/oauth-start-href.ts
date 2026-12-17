import { OAUTH_COOKIE_PATH } from "@/constants/auth/oauth";
import { safeReturnTo } from "@/lib/auth/safe-return-to";
import type { OauthProvider } from "@/types/auth/oauth";

// The "Continue with …" link: our start route, carrying the checked returnTo when there is one.
export function oauthStartHref(provider: OauthProvider, returnTo?: unknown) {
  const path = `${OAUTH_COOKIE_PATH}/${provider}/start`;
  const safe = safeReturnTo(typeof returnTo === "string" ? returnTo : null);
  return safe === "/"
    ? path
    : `${path}?${new URLSearchParams({ returnTo: safe })}`;
}
