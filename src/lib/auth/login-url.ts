import type { LoginReason } from "@/types/auth/login";

// /login?returnTo=<full path + query>[&reason=…] (§12.7). The login page checks returnTo again with
// safeReturnTo (D-234) before using it.
export function loginUrl(
  pathname: string,
  search: string,
  reason?: LoginReason,
) {
  const params = new URLSearchParams({ returnTo: `${pathname}${search}` });
  if (reason) params.set("reason", reason);
  const url: `/login?${string}` = `/login?${params.toString()}`;
  return url;
}
