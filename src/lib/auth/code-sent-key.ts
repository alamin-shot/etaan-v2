import { otpAddressOf } from "@/lib/auth/otp-address-of";
import type { OtpTarget } from "@/types/api/auth";

// Marker for "a code went to this phone or email" (D-289): what it was for + a 16-bit hash (FNV-1a).
// So short on purpose: thousands of numbers share each value, so it can't be turned back into one.
export function codeSentKey(scope: string, target: OtpTarget) {
  let hash = 0x811c9dc5;
  for (const char of otpAddressOf(target)) {
    hash = Math.imul(hash ^ (char.codePointAt(0) ?? 0), 0x01000193);
  }
  return `${scope}:${((hash >>> 16) ^ hash) & 0xffff}`;
}
