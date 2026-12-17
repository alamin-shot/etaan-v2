import { REFRESH_RETRY_DELAYS_MS } from "@/constants/auth/session";
import { createHttpClient } from "@/lib/http/create-http-client";
import { requestInterceptor } from "@/lib/http/request-interceptor";
import { waitUnlessAborted } from "@/lib/http/retry-policy";

// Its own instance, without the response interceptor: the refresh call is never bucketed.
const refreshHttp = createHttpClient("/api");
refreshHttp.interceptors.request.use(requestInterceptor);

const statusOf = async (path: string) => {
  try {
    return (await refreshHttp.post(path)).status;
  } catch {
    return 0;
  }
};

// POST /api/auth/refresh (§12.6): 2xx → true. 401/403 (refresh token invalid or expired) → false
// at once, no retry. Network errors and 5xx retry after 0.5, 1 and 2 s, then give up.
// The admin host uses the same call for staff sessions (path /admin/auth/refresh, plan 16 §3).
export async function callRefresh(
  delays: readonly number[] = REFRESH_RETRY_DELAYS_MS,
  path = "/auth/refresh",
): Promise<boolean> {
  for (let attempt = 0; ; attempt += 1) {
    const status = await statusOf(path);
    if (status >= 200 && status < 300) return true;
    const retriable = status === 0 || status >= 500;
    const delay = delays[attempt];
    if (!retriable || delay === undefined) return false;
    await waitUnlessAborted(delay);
  }
}
