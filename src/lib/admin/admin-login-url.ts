import { ADMIN_HOME } from "@/constants/admin/routes";
import type { AdminLoginReason } from "@/types/admin/session";

// /admin/login?returnTo=…[&reason=…]. The page checks returnTo with safeAdminReturnTo.
export function adminLoginUrl(returnTo: string, reason?: AdminLoginReason) {
  const params = new URLSearchParams();
  if (returnTo !== ADMIN_HOME) params.set("returnTo", returnTo);
  if (reason) params.set("reason", reason);
  const query = params.toString();
  const url: "/admin/login" | `/admin/login?${string}` = query
    ? `/admin/login?${query}`
    : "/admin/login";
  return url;
}

// GET /admin/api/auth/refresh?returnTo=… renews the session, then goes back (D-234 pattern).
export function adminRefreshUrl(returnTo: string) {
  const query = new URLSearchParams({ returnTo }).toString();
  const url: `/admin/api/auth/refresh?${string}` = `/admin/api/auth/refresh?${query}`;
  return url;
}
