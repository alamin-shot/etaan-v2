"use client";

import { useSessionWatcher } from "@/hooks/auth/use-session-watcher";

// Renders nothing: watches for an unrecoverable session (§12.7).
export function SessionWatcher() {
  useSessionWatcher();
  return null;
}
