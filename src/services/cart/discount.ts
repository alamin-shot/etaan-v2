import { clientRequest } from "@/lib/http/client-request";
import { cartSchema } from "@/validations/api/cart/cart-schemas";

// The bag's discount code (plan 24 G). The server works out the amount (§18.2).
const once = () => ({ idempotencyKey: crypto.randomUUID() });

export const applyDiscount = (code: string) =>
  clientRequest(
    { method: "PUT", url: "/cart/discount", data: { code }, ...once() },
    cartSchema,
  );

export const removeDiscount = () =>
  clientRequest(
    { method: "DELETE", url: "/cart/discount", ...once() },
    cartSchema,
  );
