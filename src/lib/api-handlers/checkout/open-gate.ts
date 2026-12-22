import "server-only";

import type { NextRequest } from "next/server";

import { cartHeaders } from "@/lib/api-handlers/cart/cart-headers";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonErrorOf } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { newCartSession, readCartSession } from "@/lib/cart/cart-cookies";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import { checkoutIdSchema } from "@/validations/api/checkout/checkout-schemas";
import type { CheckoutGate } from "@/types/api-handlers/checkout";

// Every checkout write (L7–L8): same origin → BotID where set → a possible id → who it is → limits
// per IP and per bag (§14.6, D-282 Q4). Returns the headers for the backend, or the answer to send.
export async function openGate(request: NextRequest, gate: CheckoutGate) {
  const requestId = requestIdOf(request.headers);
  const stop = (response: Response) => ({ ok: false as const, response });
  const rejected = await guardStateChange(request, requestId, gate.botLevel);
  if (rejected) return stop(rejected);
  const known = readCartSession(request);
  const session = known ?? newCartSession();
  const access = cartHeaders(request, requestId, session);
  if (!access.ok) return stop(access.response);
  const reachable = known !== null || access.signedIn;
  const possible =
    gate.id === undefined || checkoutIdSchema.safeParse(gate.id).success;
  if (!reachable || !possible) {
    return stop(jsonErrorOf(404, "NOT_FOUND", "Not found.", requestId));
  }
  const checks = [
    { rule: gate.limits.ip, key: clientIp(request.headers) },
    { rule: gate.limits.cart, key: session },
  ];
  for (const { rule, key } of checks) {
    const limit = await rateLimit(rule, key);
    if (!limit.allowed) {
      return stop(tooManyRequests(limit.retryAfterSeconds, requestId));
    }
  }
  return { ok: true as const, requestId, session, headers: access.headers };
}
