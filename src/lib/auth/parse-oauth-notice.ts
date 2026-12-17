import { OAUTH_ERRORS } from "@/constants/auth/oauth";
import { oauthProviderSchema } from "@/validations/api/auth/oauth-schemas";
import type { OauthNotice } from "@/types/auth/oauth";

// `?error=…&provider=…` after a provider sign-in failed (D-243) → the notice, or null. Unknown
// values are ignored, like `?reason=`.
export function parseOauthNotice(
  error: unknown,
  provider: unknown,
): OauthNotice | null {
  const known = OAUTH_ERRORS.find((value) => value === error);
  const parsed = oauthProviderSchema.safeParse(provider);
  return known && parsed.success
    ? { error: known, provider: parsed.data }
    : null;
}
