import type { z } from "zod";

// One public read the browser may make through /api (M3 allowlist). Schemas check the response.
export type PublicReadRoute = {
  pattern: string;
  data: z.ZodType;
  meta?: z.ZodType;
  /** Costly reads: at most RATE_LIMITS[limit] per IP. */
  limit?: "search";
};
