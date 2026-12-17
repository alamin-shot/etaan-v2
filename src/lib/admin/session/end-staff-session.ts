import { adminLoginUrl } from "@/lib/admin/admin-login-url";
import { postAdminMessage } from "@/lib/admin/session/admin-broadcast";
import type { AdminLoginReason } from "@/types/admin/session";

let ended = false;

// Leaves the console once (deduped): tells the other tabs (unless they told us), then a full page
// load of /login with the reason and the page to come back to. The cookies are already gone.
export function endStaffSession(
  reason?: AdminLoginReason,
  fromOtherTab = false,
) {
  if (ended || typeof window === "undefined") return;
  ended = true;
  if (!fromOtherTab) postAdminMessage("logout");
  const { pathname, search } = window.location;
  window.location.replace(adminLoginUrl(`${pathname}${search}`, reason));
}
