import "server-only";

import type { NextRequest } from "next/server";

import { cartHeaders } from "@/lib/api-handlers/cart/cart-headers";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { readCartSession } from "@/lib/cart/cart-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { emptyCart } from "@/lib/cart/empty-cart";
import {
  cartCountSchema,
  cartSchema,
} from "@/validations/api/cart/cart-schemas";

// GET /api/cart and /api/cart/count (L5): a guest without a cart cookie has an empty cart, with no
// backend call; a signed-in customer always has their own.
async function read(request: NextRequest, count: boolean) {
  const requestId = requestIdOf(request.headers);
  const session = readCartSession(request);
  const access = cartHeaders(request, requestId, session);
  if (!access.ok) return access.response;
  if (!session && !access.signedIn) {
    return jsonData(count ? { count: 0 } : emptyCart(), undefined, requestId);
  }
  const { headers } = access;
  const result = count
    ? await callDataSource(
        { method: "GET", path: "/cart/count", headers },
        cartCountSchema,
      )
    : await callDataSource(
        { method: "GET", path: "/cart", headers },
        cartSchema,
      );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}

export const cartRead = (request: NextRequest) => read(request, false);
export const cartCountRead = (request: NextRequest) => read(request, true);
