"use client";

import { useEffect } from "react";

import { useSessionStore } from "@/hooks/store/use-session-store";
import { endExpiredSession } from "@/lib/auth/end-expired-session";
import { selectSessionStatus } from "@/store/session/session-selectors";
import { pushToastOutside } from "@/store/ui/ui-outside";

// Reacts once when the session can no longer be renewed (§12.7): the friendly toast, sign out,
// then login with returnTo. `message` is the translated toast text.
export function useSessionWatcher(message: string) {
  const status = useSessionStore(selectSessionStatus);
  useEffect(() => {
    if (status !== "expired") return;
    void endExpiredSession(window.location, () => pushToastOutside(message));
  }, [status, message]);
}
