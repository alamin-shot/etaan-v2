import "server-only";

import { env } from "@/config/env";
import type { OtpChannel } from "@/types/api/auth";
import type { AuthActionLimit } from "@/types/api-handlers/auth-action";

// Site-wide sending caps, one pair per channel (D-090, D-237, D-241): codes per hour and per day
// across all users. Only when configured (required in production by env-rules).
export function otpGlobalLimits<T>(channel: OtpChannel): AuthActionLimit<T>[] {
  const caps =
    channel === "sms"
      ? { hour: env.OTP_GLOBAL_PER_HOUR, day: env.OTP_DAILY_BUDGET }
      : {
          hour: env.OTP_EMAIL_GLOBAL_PER_HOUR,
          day: env.OTP_EMAIL_DAILY_BUDGET,
        };
  const rules = [
    { name: `otp-${channel}-hour`, tokens: caps.hour, window: "1 h" as const },
    { name: `otp-${channel}-day`, tokens: caps.day, window: "1 d" as const },
  ];
  return rules.flatMap(({ tokens, ...rule }) =>
    tokens ? [{ rule: { ...rule, tokens }, key: () => "all" }] : [],
  );
}
