import "server-only";

import type { NextRequest } from "next/server";

import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import type { AuthActionLimit } from "@/types/api-handlers/auth-action";

// Runs the limits in order; the first one used up wins (429 + Retry-After, D-090).
export async function checkLimits<T>(
  request: NextRequest,
  body: T,
  limits: AuthActionLimit<T>[],
) {
  for (const { rule, key } of limits) {
    const outcome = await rateLimit(rule, await key(request, body));
    if (!outcome.allowed) return outcome;
  }
  return null;
}
