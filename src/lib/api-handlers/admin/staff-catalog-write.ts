import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { assertStaff } from "@/lib/api-handlers/admin/staff-auth";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import type { PermissionCode } from "@/types/admin/staff";
import type { RateLimitRule } from "@/types/security/rate-limit";

// Every catalogue write (plan 17 §3): same origin, the permission, then a rate limit per staff member
// (60 writes a minute; photo uploads have their own). The staff check, or the response to send.
export async function staffCatalogWrite(
  request: NextRequest,
  requestId: string,
  code: PermissionCode | readonly PermissionCode[],
  rule: RateLimitRule = RATE_LIMITS.adminCatalogWrite,
) {
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return { ok: false as const, response: rejected };
  const auth = await assertStaff(request, requestId, code);
  if (!auth.ok) return auth;
  const limit = await rateLimit(rule, auth.me.staff.id);
  if (!limit.allowed) {
    return {
      ok: false as const,
      response: tooManyRequests(limit.retryAfterSeconds, requestId),
    };
  }
  return auth;
}
