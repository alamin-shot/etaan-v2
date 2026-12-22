import { postAuthMessage } from "@/lib/auth/broadcast";
import { withAuthLock } from "@/lib/http/refresh/cross-tab-lock";
import { callRefresh } from "@/lib/http/refresh/refresh-call";
import { shopRefreshHttp } from "@/lib/http/refresh/shop-refresh-http";
import { readSessionStamp } from "@/lib/http/refresh/session-stamp";
import {
  isSessionExpired,
  markActive,
  markExpired,
  markRefreshing,
} from "@/store/session/session-outside";

let inFlight: Promise<boolean> | null = null;

async function run(): Promise<boolean> {
  const stampBefore = readSessionStamp();
  markRefreshing();
  const ok = await withAuthLock(async () => {
    // Another tab refreshed while we waited for the lock: its new cookies are ours too.
    const stampNow = readSessionStamp();
    if (stampBefore !== null && stampNow !== null && stampNow > stampBefore) {
      return true;
    }
    return callRefresh(shopRefreshHttp);
  });
  if (ok) {
    markActive();
    postAuthMessage("refreshed");
  } else {
    markExpired();
  }
  return ok;
}

// §12.2: one refresh at a time in this tab; every caller shares the same promise. An expired
// session is not refreshed again (the SessionWatcher is already signing out).
export function refreshOnce(): Promise<boolean> {
  if (isSessionExpired()) return Promise.resolve(false);
  inFlight ??= run().finally(() => {
    inFlight = null;
  });
  return inFlight;
}
