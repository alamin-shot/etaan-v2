import "server-only";

import { env } from "@/config/env";
import type { AuthActionLimit } from "@/types/api-handlers/auth-action";

// Site-wide SMS caps (D-090, D-237): only when configured (required in production by env-rules).
export function otpGlobalLimits<T>(): AuthActionLimit<T>[] {
  const limits: AuthActionLimit<T>[] = [];
  if (env.OTP_GLOBAL_PER_HOUR) {
    limits.push({
      rule: {
        name: "otp-hour",
        tokens: env.OTP_GLOBAL_PER_HOUR,
        window: "1 h",
      },
      key: () => "all",
    });
  }
  if (env.OTP_DAILY_BUDGET) {
    limits.push({
      rule: { name: "otp-day", tokens: env.OTP_DAILY_BUDGET, window: "1 d" },
      key: () => "all",
    });
  }
  return limits;
}
