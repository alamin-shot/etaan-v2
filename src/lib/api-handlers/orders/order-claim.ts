import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { cartHeaders } from "@/lib/api-handlers/cart/cart-headers";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { readCartSession } from "@/lib/cart/cart-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import {
  orderClaimRequestSchema,
  orderClaimResponseSchema,
} from "@/validations/api/orders/tracking-schemas";

// POST /api/orders/claim (D-230, D-232): for a signed-in customer. The device's bag id proves the
// order just placed here; the backend knows the verified phone.
export async function orderClaim(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const access = cartHeaders(request, requestId, readCartSession(request));
  if (!access.ok) return access.response;
  if (!access.signedIn) {
    return jsonErrorOf(401, "UNAUTHENTICATED", "Not signed in.", requestId);
  }
  const parsed = orderClaimRequestSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const ip = clientIp(request.headers);
  const limit = await rateLimit(RATE_LIMITS.orderClaimIp, ip);
  if (!limit.allowed) {
    return tooManyRequests(limit.retryAfterSeconds, requestId);
  }
  const result = await callDataSource(
    {
      method: "POST",
      path: "/orders/claim",
      body: parsed.data,
      headers: access.headers,
    },
    orderClaimResponseSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
