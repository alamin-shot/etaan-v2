"use client";

import { useAuthStore } from "@/hooks/store/use-auth-store";
import { readSessionStamp } from "@/lib/http/refresh/session-stamp";
import { selectAuthStatus } from "@/store/auth/auth-selectors";

// A private page's content shows unless this tab is signed out: after a logout here or in another
// tab (cookies gone) it disappears at once, before the move to login (D-248). A failed first check
// with the session stamp still there (e.g. a network blip) keeps it; the server checked the session.
export function usePrivateVisible() {
  const anonymous = useAuthStore(selectAuthStatus) === "anonymous";
  return !(anonymous && readSessionStamp() === null);
}
