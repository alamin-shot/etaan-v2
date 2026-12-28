import { ADMIN_RENEW_PATH } from "@/constants/admin/routes";
import { ADMIN_LOCK_NAME } from "@/constants/admin/session";
import { staffRefreshHttp } from "@/lib/admin/http/staff-refresh-http";
import { readStaffStamp } from "@/lib/admin/http/staff-stamp";
import { callRefresh } from "@/lib/http/refresh/refresh-call";

let inFlight: Promise<boolean> | null = null;

const withLock = <T>(run: () => Promise<T>): Promise<T> =>
  typeof navigator !== "undefined" && navigator.locks
    ? navigator.locks.request(ADMIN_LOCK_NAME, run)
    : run();

async function run() {
  const before = readStaffStamp();
  return withLock(async () => {
    // Another tab renewed the session while we waited: its new cookies are ours too.
    const now = readStaffStamp();
    if (before !== null && now !== null && now > before) return true;
    return callRefresh(staffRefreshHttp, ADMIN_RENEW_PATH);
  });
}

// Staff silent refresh (plan 16 §3, §12.2/12.10): one at a time per tab, one at a time across
// tabs (Web Lock "adm-refresh"). Staff browsers are current, so there is no BroadcastChannel
// lock fallback; without Web Locks the stamp check above still skips a repeat refresh.
export function refreshStaffOnce(): Promise<boolean> {
  inFlight ??= run().finally(() => {
    inFlight = null;
  });
  return inFlight;
}
