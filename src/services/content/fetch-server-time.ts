import { clientRequest } from "@/lib/http/client-request";
import { serverTimeSchema } from "@/validations/api/content/promotions-schemas";

// Browser: the server's clock for countdowns (D-034), through /api and never cached.
export function fetchServerTime(signal?: AbortSignal) {
  return clientRequest(
    { method: "GET", url: "/time", signal },
    serverTimeSchema,
  );
}
