import { EXPIRY_NOTICE_MS } from "@/constants/auth/session";
import { postAuthMessage } from "@/lib/auth/broadcast";
import { loginUrl } from "@/lib/auth/login-url";
import { waitUnlessAborted } from "@/lib/http/retry-policy";
import { logout } from "@/services/auth/logout";

let started = false;

// Total failure (§12.7, D-020), once per page: show the toast, sign out with reason "expired"
// (cookies cleared, drafts kept), tell other tabs, and after the toast had time to be read, a
// full navigation to login with returnTo.
export async function endExpiredSession(
  location: Location,
  notify: () => void,
) {
  if (started) return;
  started = true;
  notify();
  postAuthMessage("logout");
  await Promise.all([
    logout({ reason: "expired" }),
    waitUnlessAborted(EXPIRY_NOTICE_MS),
  ]);
  location.assign(loginUrl(location.pathname, location.search));
}
