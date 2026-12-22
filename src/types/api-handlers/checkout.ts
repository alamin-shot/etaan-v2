import type { z } from "zod";

import type { HttpMethod } from "@/types/data-source/request";
import type { BotCheckLevel } from "@/types/security/bot-check";
import type { RateLimitRule } from "@/types/security/rate-limit";

// First checks of every checkout call from the browser.
export type CheckoutGate = {
  /** The checkout id from the path; left out when starting one. */
  id?: string;
  botLevel?: BotCheckLevel;
  limits: { ip: RateLimitRule; cart: RateLimitRule };
};

export type CheckoutStepWrite = {
  id: string;
  method: HttpMethod;
  action: "address" | "payment-method" | "phone-code/verify";
  body: z.ZodType;
};
