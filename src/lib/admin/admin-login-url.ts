import type { AdminLoginReason } from "@/types/admin/session";

// /login?returnTo=…[&reason=…] on the admin host. The page checks returnTo with safeReturnTo.
export function adminLoginUrl(returnTo: string, reason?: AdminLoginReason) {
  const params = new URLSearchParams();
  if (returnTo !== "/") params.set("returnTo", returnTo);
  if (reason) params.set("reason", reason);
  const query = params.toString();
  const url: "/login" | `/login?${string}` = query
    ? `/login?${query}`
    : "/login";
  return url;
}

// GET /api/admin/auth/refresh?returnTo=… renews the session, then goes back (D-234 pattern).
export function adminRefreshUrl(returnTo: string) {
  const query = new URLSearchParams({ returnTo }).toString();
  const url: `/api/admin/auth/refresh?${string}` = `/api/admin/auth/refresh?${query}`;
  return url;
}
