import { clientRequest } from "@/lib/http/client-request";
import {
  cartCountSchema,
  cartSchema,
} from "@/validations/api/cart/cart-schemas";
import type { CartAdd } from "@/types/api/cart";

// Browser cart calls (L5, D-280), all through /api. Prices are never sent: the server sets them.
// Each write carries a key, so it can be sent again after a silent session renewal (§12.12).
const once = () => ({ idempotencyKey: crypto.randomUUID() });
export const getCart = (signal?: AbortSignal) =>
  clientRequest({ method: "GET", url: "/cart", signal }, cartSchema);

export const getCartCount = (signal?: AbortSignal) =>
  clientRequest({ method: "GET", url: "/cart/count", signal }, cartCountSchema);

export const addCartItem = (body: CartAdd) =>
  clientRequest(
    { method: "POST", url: "/cart/items", data: body, ...once() },
    cartSchema,
  );

export const updateCartItem = (lineId: string, qty: number) =>
  clientRequest(
    {
      method: "PATCH",
      url: `/cart/items/${encodeURIComponent(lineId)}`,
      data: { qty },
      idempotent: true,
      ...once(),
    },
    cartSchema,
  );

export const removeCartItem = (lineId: string) =>
  clientRequest(
    {
      method: "DELETE",
      url: `/cart/items/${encodeURIComponent(lineId)}`,
      idempotent: true,
      ...once(),
    },
    cartSchema,
  );

// After sign-in: this device's bag joins the customer's (D-076). A repeat adds nothing.
export const mergeCart = () =>
  clientRequest(
    { method: "POST", url: "/cart/merge", idempotent: true, ...once() },
    cartSchema,
  );
