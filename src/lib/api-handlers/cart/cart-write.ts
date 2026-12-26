import "server-only";

import type { NextRequest } from "next/server";
import type { z } from "zod";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { cartHeaders } from "@/lib/api-handlers/cart/cart-headers";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import {
  newCartSession,
  readCartSession,
  setCartCookies,
} from "@/lib/cart/cart-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import { cartSchema } from "@/validations/api/cart/cart-schemas";
import type { RateLimitRule } from "@/types/security/rate-limit";
import type {
  DataSourceRequest,
  HttpMethod,
} from "@/types/data-source/request";

// One cart change (L5, D-280): same origin → body checked again (§7.4) → limits per IP and per
// cart (§14.6) → backend with the cart id and the customer's token → the cart.
export async function cartWrite(
  request: NextRequest,
  method: HttpMethod,
  path: DataSourceRequest["path"],
  body?: z.ZodType,
  extraLimit?: RateLimitRule,
) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  let input: unknown;
  if (body) {
    const parsed = body.safeParse(await readJsonBody(request, 1_024));
    if (!parsed.success) return validationFailed(parsed.error, requestId);
    input = parsed.data;
  }
  const session = readCartSession(request) ?? newCartSession();
  const access = cartHeaders(request, requestId, session);
  if (!access.ok) return access.response;
  const ip = clientIp(request.headers);
  for (const [rule, key] of [
    [RATE_LIMITS.cartWriteIp, ip],
    [RATE_LIMITS.cartWriteCart, session],
    [extraLimit, ip],
  ] as const) {
    if (!rule) continue;
    const limit = await rateLimit(rule, key);
    if (!limit.allowed)
      return tooManyRequests(limit.retryAfterSeconds, requestId);
  }
  const result = await callDataSource(
    { method, path, body: input, headers: access.headers },
    cartSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  return setCartCookies(
    request,
    jsonData(result.data, undefined, requestId),
    session,
  );
}
