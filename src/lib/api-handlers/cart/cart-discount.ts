import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { cartWrite } from "@/lib/api-handlers/cart/cart-write";
import { jsonErrorOf } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { discountCodeSchema } from "@/validations/api/cart/discount-schemas";

// PUT { code } and DELETE the bag's discount code (BACKEND-ADMIN §7). 404 while the part is off.
export async function cartDiscount(
  request: NextRequest,
  method: "PUT" | "DELETE",
) {
  if (!isModuleOn("discounts")) {
    const requestId = requestIdOf(request.headers);
    return jsonErrorOf(404, "NOT_FOUND", "Not found.", requestId);
  }
  return method === "PUT"
    ? cartWrite(
        request,
        method,
        "/cart/discount",
        discountCodeSchema,
        RATE_LIMITS.discountCodeIp,
      )
    : cartWrite(request, method, "/cart/discount");
}
