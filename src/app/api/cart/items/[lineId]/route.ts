import type { NextRequest } from "next/server";

import { jsonErrorOf } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { cartWrite } from "@/lib/api-handlers/cart/cart-write";
import {
  cartLineIdSchema,
  cartQtySchema,
} from "@/validations/api/cart/cart-schemas";

const missing = (request: NextRequest) =>
  jsonErrorOf(404, "NOT_FOUND", "Not found.", requestIdOf(request.headers));

// PATCH { qty } and DELETE one line of the bag (L5).
export async function PATCH(
  request: NextRequest,
  { params }: RouteContext<"/api/cart/items/[lineId]">,
) {
  const { lineId } = await params;
  if (!cartLineIdSchema.safeParse(lineId).success) return missing(request);
  return cartWrite(request, "PATCH", `/cart/items/${lineId}`, cartQtySchema);
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext<"/api/cart/items/[lineId]">,
) {
  const { lineId } = await params;
  if (!cartLineIdSchema.safeParse(lineId).success) return missing(request);
  return cartWrite(request, "DELETE", `/cart/items/${lineId}`);
}
