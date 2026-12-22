import { clientRequest } from "@/lib/http/client-request";
import { orderClaimResponseSchema } from "@/validations/api/orders/tracking-schemas";

// Browser: POST /api/orders/claim → { linked }. Safe to repeat: a linked order stays linked.
export const claimOrders = (orderId?: string) =>
  clientRequest(
    {
      method: "POST",
      url: "/orders/claim",
      data: { orderId },
      idempotent: true,
      idempotencyKey: crypto.randomUUID(),
    },
    orderClaimResponseSchema,
  );
