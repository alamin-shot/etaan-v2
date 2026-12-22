import "server-only";

import type { NextRequest } from "next/server";

import { IDEMPOTENCY_HEADER } from "@/constants/checkout/checkout";
import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { openGate } from "@/lib/api-handlers/checkout/open-gate";
import { ordersPaused } from "@/lib/api-handlers/checkout/orders-paused";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { placedOrderSchema } from "@/validations/api/checkout/checkout-schemas";

const KEY = /^[0-9a-f-]{36}$/;

// POST /api/checkout/{id}/place-order (L8): sends no amounts, only the checkout id and the
// idempotency key (§18.2, §18.8). The backend checks prices, stock and limits again; the same
// checkout always answers with the same order.
export async function placeOrder(request: NextRequest, id: string) {
  const gate = await openGate(request, {
    id,
    botLevel: "deepAnalysis",
    limits: { ip: RATE_LIMITS.placeOrderIp, cart: RATE_LIMITS.placeOrderCart },
  });
  if (!gate.ok) return gate.response;
  const { requestId, headers } = gate;
  const paused = ordersPaused(requestId);
  if (paused) return paused;
  const key = request.headers.get(IDEMPOTENCY_HEADER) ?? "";
  if (!KEY.test(key)) {
    return jsonErrorOf(
      422,
      "VALIDATION_FAILED",
      "The Idempotency-Key is missing.",
      requestId,
    );
  }
  const result = await callDataSource(
    {
      method: "POST",
      path: `/checkout/${id}/place-order`,
      headers: { ...headers, [IDEMPOTENCY_HEADER]: key },
    },
    placedOrderSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
