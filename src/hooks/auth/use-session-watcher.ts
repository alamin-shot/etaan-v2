"use client";

import { useEffect } from "react";

import { useSessionStore } from "@/hooks/store/use-session-store";
import { endExpiredSession } from "@/lib/auth/end-expired-session";
import { selectSessionStatus } from "@/store/session/session-selectors";

// Reacts once when the session can no longer be renewed (§12.7): sign out, then login with
// returnTo and reason=expired (the notice is shown there, D-236).
export function useSessionWatcher() {
  const status = useSessionStore(selectSessionStatus);
  useEffect(() => {
    if (status === "expired") void endExpiredSession(window.location);
  }, [status]);
}
