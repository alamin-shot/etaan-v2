import "server-only";

import { cartDiscount } from "@/lib/api-handlers/cart/cart-discount";
import { cartLineWrite } from "@/lib/api-handlers/cart/cart-line-write";
import { cartCountRead, cartRead } from "@/lib/api-handlers/cart/cart-reads";
import { cartWrite } from "@/lib/api-handlers/cart/cart-write";
import { cartAddSchema } from "@/validations/api/cart/cart-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

// The bag (L5–L6): read, count, add, change or remove a line, join after sign-in (D-076).
export const CART_ROUTES: readonly ServerRoute[] = [
  { method: "GET", pattern: "/cart", handler: cartRead },
  { method: "GET", pattern: "/cart/count", handler: cartCountRead },
  {
    method: "POST",
    pattern: "/cart/items",
    handler: (request) =>
      cartWrite(request, "POST", "/cart/items", cartAddSchema),
  },
  {
    method: "PATCH",
    pattern: "/cart/items/:lineId",
    handler: (request, { lineId }) => cartLineWrite(request, "PATCH", lineId),
  },
  {
    method: "DELETE",
    pattern: "/cart/items/:lineId",
    handler: (request, { lineId }) => cartLineWrite(request, "DELETE", lineId),
  },
  {
    method: "PUT",
    pattern: "/cart/discount",
    handler: (request) => cartDiscount(request, "PUT"),
  },
  {
    method: "DELETE",
    pattern: "/cart/discount",
    handler: (request) => cartDiscount(request, "DELETE"),
  },
  {
    method: "POST",
    pattern: "/cart/merge",
    handler: (request) => cartWrite(request, "POST", "/cart/merge"),
  },
];
