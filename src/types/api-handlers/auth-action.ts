import type { NextRequest } from "next/server";

import type { RateLimitRule } from "@/types/security/rate-limit";

// One rate limit of an auth action: the rule and the key built from the request and its body.
export type AuthActionLimit<T> = {
  rule: RateLimitRule;
  key: (request: NextRequest, body: T) => string | Promise<string>;
};
