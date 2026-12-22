import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { openGate } from "@/lib/api-handlers/checkout/open-gate";
import { ordersPaused } from "@/lib/api-handlers/checkout/orders-paused";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { setCartCookies } from "@/lib/cart/cart-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  checkoutProgressSchema,
  checkoutSessionSchema,
} from "@/validations/api/checkout/checkout-schemas";

// POST /checkout/sessions (L7): the backend holds the bag's items. The browser gets only the
// id and the first unfinished screen.
export async function startCheckout(request: NextRequest) {
  const gate = await openGate(request, {
    botLevel: "basic",
    limits: {
      ip: RATE_LIMITS.checkoutStartIp,
      cart: RATE_LIMITS.checkoutStartCart,
    },
  });
  if (!gate.ok) return gate.response;
  const { requestId, headers, session } = gate;
  const paused = ordersPaused(requestId);
  if (paused) return paused;
  const result = await callDataSource(
    { method: "POST", path: "/checkout/sessions", headers },
    checkoutSessionSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  const progress = checkoutProgressSchema.parse(result.data);
  return setCartCookies(
    request,
    jsonData(progress, undefined, requestId),
    session,
  );
}
