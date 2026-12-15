"use client";

import { useSessionWatcher } from "@/hooks/auth/use-session-watcher";
import type { SessionWatcherProps } from "@/types/components/features/session";

// Renders nothing: watches for an unrecoverable session (§12.7).
export function SessionWatcher({ expiredMessage }: SessionWatcherProps) {
  useSessionWatcher(expiredMessage);
  return null;
}
