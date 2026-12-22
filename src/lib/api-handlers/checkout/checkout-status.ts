import "server-only";

import type { NextRequest } from "next/server";

import { cartHeaders } from "@/lib/api-handlers/cart/cart-headers";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { readCartSession } from "@/lib/cart/cart-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  checkoutIdSchema,
  checkoutProgressSchema,
  checkoutSessionSchema,
} from "@/validations/api/checkout/checkout-schemas";

// GET /api/checkout/{id} (L8): after a lost connection the review screen asks whether the order
// exists. Only the id, the step and the order id leave the server.
export async function checkoutStatus(request: NextRequest, id: string) {
  const requestId = requestIdOf(request.headers);
  const session = readCartSession(request);
  const access = cartHeaders(request, requestId, session);
  if (!access.ok) return access.response;
  const reachable = session !== null || access.signedIn;
  if (!reachable || !checkoutIdSchema.safeParse(id).success) {
    return jsonErrorOf(404, "NOT_FOUND", "Not found.", requestId);
  }
  const result = await callDataSource(
    { method: "GET", path: `/checkout/${id}`, headers: access.headers },
    checkoutSessionSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  const progress = checkoutProgressSchema.parse(result.data);
  return jsonData(progress, undefined, requestId);
}
