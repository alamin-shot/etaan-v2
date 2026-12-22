import { clientRequest } from "@/lib/http/client-request";
import { orderTrackingSchema } from "@/validations/api/orders/tracking-schemas";
import type { OrderTrackRequest } from "@/types/api/orders";

// Browser: POST /api/orders/track (L9). A POST, so the phone number is never in a URL or a log.
export const trackOrder = (data: OrderTrackRequest) =>
  clientRequest(
    { method: "POST", url: "/orders/track", data },
    orderTrackingSchema,
  );
