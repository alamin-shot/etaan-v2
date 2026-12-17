import { ADMIN_LOGIN_REASONS } from "@/constants/admin/session";
import type { AdminLoginReason } from "@/types/admin/session";

// `?reason=` on the staff sign-in page; anything else is ignored.
export function parseAdminLoginReason(value: unknown): AdminLoginReason | null {
  return ADMIN_LOGIN_REASONS.find((reason) => reason === value) ?? null;
}
