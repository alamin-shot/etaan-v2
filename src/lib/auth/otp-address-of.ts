import type { OtpTarget } from "@/types/api/auth";

// The phone or email a code goes to, for rate-limit keys. Emails in lower case, so a change of
// case does not get a new allowance (D-090, D-240).
export const otpAddressOf = (target: OtpTarget) =>
  target.channel === "sms" ? target.phone : target.email.toLowerCase();
