import { clientRequest } from "@/lib/http/client-request";
import { availabilitySchema } from "@/validations/api/catalog/availability-schema";

// Browser: GET /api/catalog/products/{slug}/availability (public, cached ~60 s, D-068).
export const getAvailability = (slug: string, signal?: AbortSignal) =>
  clientRequest(
    {
      method: "GET",
      url: `/catalog/products/${encodeURIComponent(slug)}/availability`,
      signal,
    },
    availabilitySchema,
  );
