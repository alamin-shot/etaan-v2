import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { checkLimits } from "@/lib/api-handlers/auth/check-limits";
import { byIdentity } from "@/lib/api-handlers/auth/limit-keys";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { authForwardHeaders } from "@/lib/auth/auth-forward-headers";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { clientIp } from "@/lib/rate-limit/client-ip";
import {
  orderTrackingSchema,
  orderTrackRequestSchema,
} from "@/validations/api/orders/tracking-schemas";
import type { OrderTrackRequest } from "@/types/api/orders";

// POST /api/orders/track (L9): limits per IP and per order number, so numbers and phones cannot be
// guessed. Nothing about the customer comes back.
export async function orderTrack(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const parsed = orderTrackRequestSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const limited = await checkLimits<OrderTrackRequest>(request, parsed.data, [
    { rule: RATE_LIMITS.orderTrackIp, key: (req) => clientIp(req.headers) },
    {
      rule: RATE_LIMITS.orderTrackOrder,
      key: (_, body) => byIdentity(body.orderNumber),
    },
  ]);
  if (limited) return tooManyRequests(limited.retryAfterSeconds, requestId);
  const result = await callDataSource(
    {
      method: "POST",
      path: "/orders/track",
      body: parsed.data,
      headers: authForwardHeaders(request, requestId),
    },
    orderTrackingSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
