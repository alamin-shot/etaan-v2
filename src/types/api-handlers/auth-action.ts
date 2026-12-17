import type { NextRequest } from "next/server";
import type { z } from "zod";

import type { BotCheckLevel } from "@/types/security/bot-check";
import type { RateLimitRule } from "@/types/security/rate-limit";

// One rate limit of an auth action: the rule and the key built from the request and its body.
export type AuthActionLimit<T> = {
  rule: RateLimitRule;
  key: (request: NextRequest, body: T) => string | Promise<string>;
};

// A browser auth action that answers 204: checked, limited, then forwarded to the backend path.
export type AuthActionConfig<S extends z.ZodType> = {
  schema: S;
  path: `/${string}`;
  botLevel?: BotCheckLevel;
  limits: AuthActionLimit<z.output<S>>[];
  /** The password field to check against the common-password list (D-094), if any. */
  password?: (body: z.output<S>) => string | undefined;
};
