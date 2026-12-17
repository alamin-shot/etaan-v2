import type { AxiosResponse } from "axios";

import { endStaffSession } from "@/lib/admin/session/end-staff-session";
import { refreshStaffOnce } from "@/lib/admin/http/staff-refresh-once";
import { errorCodeOf } from "@/lib/http/error-code-of";
import { addToBucket, flushBucket } from "@/lib/http/refresh/bucket";
import { canReplay, notReplayed } from "@/lib/http/refresh/replay-guard";
import type { ReplayRequest } from "@/types/http/refresh";

const isAuthPath = (url: string | undefined) =>
  (url ?? "").startsWith("/auth/");

// The shop's bucket rules (§12.2–12.4) with the staff refresh: 401 TOKEN_EXPIRED waits in the
// bucket, one refresh runs, then it is replayed once. The refresh failing, or 401
// UNAUTHENTICATED, ends the staff session (sign-in page with reason=expired).
export function createAdminResponseInterceptor(replay: ReplayRequest) {
  return (response: AxiosResponse): AxiosResponse | Promise<AxiosResponse> => {
    if (response.status !== 401 || isAuthPath(response.config.url))
      return response;
    const code = errorCodeOf(response.data);
    if (code === "UNAUTHENTICATED") {
      endStaffSession("expired");
      return response;
    }
    if (code !== "TOKEN_EXPIRED" || response.config.retried) return response;
    const refreshed = refreshStaffOnce().then((ok) => {
      if (!ok) endStaffSession("expired");
      return ok;
    });
    if (!canReplay(response)) {
      void refreshed;
      return Promise.reject(notReplayed(response));
    }
    const waiting = addToBucket(response.config, response);
    void refreshed.then((ok) => flushBucket(ok, replay));
    return waiting;
  };
}
