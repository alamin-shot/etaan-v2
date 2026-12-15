import { AUTH_LOCK_NAME } from "@/constants/auth/session";
import {
  startBroadcastLock,
  withBroadcastLock,
} from "@/lib/http/refresh/broadcast-lock";

const hasWebLocks = () =>
  typeof navigator !== "undefined" && Boolean(navigator.locks);

if (!hasWebLocks()) startBroadcastLock();

// §12.10: only one tab refreshes at a time (rotating refresh tokens would otherwise end the
// session). 1) Web Locks (Chrome 69+, Firefox 96+, Safari/iOS 15.4+, MDN BCD). 2) Without them,
// a BroadcastChannel hand-off. 3) Without either, this tab refreshes alone; the session-stamp
// check in single-flight.ts still skips a refresh another tab already made.
export async function withAuthLock<T>(run: () => Promise<T>): Promise<T> {
  if (hasWebLocks()) return navigator.locks.request(AUTH_LOCK_NAME, run);
  if (typeof BroadcastChannel !== "undefined") return withBroadcastLock(run);
  return run();
}
