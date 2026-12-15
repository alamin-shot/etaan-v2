import type { AxiosResponse } from "axios";

import { UNBUCKETED_AUTH_PATHS } from "@/constants/auth/session";
import { addToBucket, flushBucket } from "@/lib/http/refresh/bucket";
import { canReplay, notReplayed } from "@/lib/http/refresh/replay-guard";
import { readSessionStamp } from "@/lib/http/refresh/session-stamp";
import { refreshOnce } from "@/lib/http/refresh/single-flight";
import { markExpired } from "@/store/session/session-outside";
import type { ReplayRequest } from "@/types/http/refresh";

const errorCode = (body: unknown) => {
  if (typeof body !== "object" || body === null || !("error" in body))
    return "";
  const { error } = body;
  if (typeof error !== "object" || error === null || !("code" in error))
    return "";
  return String(error.code);
};

const isAuthPath = (url: string | undefined) =>
  UNBUCKETED_AUTH_PATHS.some((path) => (url ?? "").startsWith(path));

// §12.2–12.4. 401 TOKEN_EXPIRED → the request waits in the bucket, one refresh runs, then it is
// replayed once. Auth endpoints and replays are never bucketed; writes without an
// Idempotency-Key are not replayed (§12.12) but still trigger the refresh. 401 UNAUTHENTICATED while this
// browser still has a session stamp = the session was revoked → expired (the SessionWatcher
// signs out through /api/auth/logout, which clears the cookies, D-233).
export function createResponseInterceptor(replay: ReplayRequest) {
  return (response: AxiosResponse): AxiosResponse | Promise<AxiosResponse> => {
    if (response.status !== 401 || isAuthPath(response.config.url)) {
      return response;
    }
    const code = errorCode(response.data);
    if (code === "UNAUTHENTICATED") {
      if (readSessionStamp() !== null) markExpired();
      return response;
    }
    if (code !== "TOKEN_EXPIRED" || response.config.retried) return response;
    if (!canReplay(response)) {
      void refreshOnce();
      return Promise.reject(notReplayed(response));
    }
    const waiting = addToBucket(response.config, response);
    void refreshOnce().then((ok) => flushBucket(ok, replay));
    return waiting;
  };
}
