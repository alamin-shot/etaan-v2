import { findUserByEmail, findUserByPhone } from "@/mocks/helpers/users";
import type { OtpTarget } from "@/types/api/auth";
import type { MockStore } from "@/types/mocks/store";

// The account that already has this phone or email (any account, the caller's own included).
export function contactOwner(store: MockStore, target: OtpTarget) {
  return target.channel === "sms"
    ? findUserByPhone(store, target.phone)
    : findUserByEmail(store, target.email.toLowerCase());
}
