import type { OauthError, OauthProvider } from "@/types/auth/oauth";

// Back to /login after a provider sign-in did not finish: keep returnTo, and add the notice
// (`error` + `provider`) unless the visitor simply cancelled.
export function oauthLoginUrl(
  returnTo: string,
  provider: OauthProvider,
  error?: OauthError,
) {
  const params = new URLSearchParams();
  if (returnTo !== "/") params.set("returnTo", returnTo);
  if (error) {
    params.set("error", error);
    params.set("provider", provider);
  }
  const query = params.toString();
  return query ? `/login?${query}` : "/login";
}
