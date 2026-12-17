import { postAuthMessage } from "@/lib/auth/broadcast";
import { loginUrl } from "@/lib/auth/login-url";
import { safeReturnTo } from "@/lib/auth/safe-return-to";
import { logout } from "@/services/auth/logout";

let started = false;

// Where to come back to: this page, or on /login itself its own returnTo (never /login inside
// returnTo, D-248).
function backTo(location: Location) {
  if (location.pathname !== "/login")
    return `${location.pathname}${location.search}`;
  return safeReturnTo(new URLSearchParams(location.search).get("returnTo"));
}

// Total failure (§12.7, D-020), once per page: sign out with reason "expired" (cookies cleared,
// drafts kept), tell other tabs, then at once a full navigation to login with returnTo and
// reason=expired; the login page shows the friendly notice (D-236).
export async function endExpiredSession(location: Location) {
  if (started) return;
  started = true;
  postAuthMessage("logout");
  await logout({ reason: "expired" });
  location.assign(loginUrl(backTo(location), "", "expired"));
}
