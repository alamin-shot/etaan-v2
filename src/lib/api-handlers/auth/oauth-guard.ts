import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { oauthEnabled } from "@/lib/auth/oauth-enabled";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { oauthProviderSchema } from "@/validations/api/auth/oauth-schemas";

// First checks of both OAuth routes: a known, switched-on provider (else 404) and the per-IP limit
// (else 429). These are browser navigations, so there is no origin check: `state` protects them.
export async function oauthGuard(request: NextRequest, rawProvider: string) {
  const parsed = oauthProviderSchema.safeParse(rawProvider);
  if (!parsed.success || !oauthEnabled(parsed.data)) {
    return { ok: false as const, status: 404, retryAfter: 0 };
  }
  const limit = await rateLimit(RATE_LIMITS.oauth, clientIp(request.headers));
  if (!limit.allowed) {
    return {
      ok: false as const,
      status: 429,
      retryAfter: limit.retryAfterSeconds,
    };
  }
  return { ok: true as const, provider: parsed.data };
}
