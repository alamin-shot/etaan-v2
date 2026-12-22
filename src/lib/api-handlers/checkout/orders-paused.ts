import "server-only";

import { env } from "@/config/env";
import { jsonErrorOf } from "@/lib/api-proxy/json-response";

// ORDERS_OPEN=false stops new orders while browsing keeps working (plan 22 §4.11). 409, not 503: the
// browser must not take it for a lost connection and try again.
export const ordersPaused = (requestId: string) =>
  env.ORDERS_OPEN === "false"
    ? jsonErrorOf(
        409,
        "ORDERS_PAUSED",
        "The shop is not taking orders now.",
        requestId,
      )
    : null;
