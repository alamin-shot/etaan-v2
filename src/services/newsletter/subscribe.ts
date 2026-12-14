import { z } from "zod";

import { clientRequest } from "@/lib/http/client-request";
import type { NewsletterRequest } from "@/types/api/newsletter";

// Browser: footer sign-up → our /api handler (204 on success). Never retried automatically.
export function subscribeToNewsletter(body: NewsletterRequest) {
  return clientRequest(
    { method: "POST", url: "/newsletter/subscribe", data: body },
    z.undefined(),
  );
}
