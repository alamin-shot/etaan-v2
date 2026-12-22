import "server-only";

import type { NextRequest } from "next/server";

import { cartWrite } from "@/lib/api-handlers/cart/cart-write";
import { jsonErrorOf } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import {
  cartLineIdSchema,
  cartQtySchema,
} from "@/validations/api/cart/cart-schemas";

// PATCH { qty } and DELETE one line of the bag (L5).
export async function cartLineWrite(
  request: NextRequest,
  method: "PATCH" | "DELETE",
  lineId = "",
) {
  if (!cartLineIdSchema.safeParse(lineId).success) {
    const requestId = requestIdOf(request.headers);
    return jsonErrorOf(404, "NOT_FOUND", "Not found.", requestId);
  }
  const body = method === "PATCH" ? cartQtySchema : undefined;
  return cartWrite(request, method, `/cart/items/${lineId}`, body);
}
