import { ADMIN_API_PREFIX, ADMIN_HOME } from "@/constants/admin/routes";
import { safeReturnTo } from "@/lib/auth/safe-return-to";

// Where staff go after signing in or renewing (plan 19): an admin page only, never a shop page or
// the staff API. Anything else → the overview.
export function safeAdminReturnTo(value: string | null | undefined): string {
  const path = safeReturnTo(value);
  const isAdminPage =
    /^\/admin(?:[/?#]|$)/.test(path) && !path.startsWith(ADMIN_API_PREFIX);
  return isAdminPage ? path : ADMIN_HOME;
}
