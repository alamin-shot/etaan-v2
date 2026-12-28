import type { AxiosInstance } from "axios";

import { REFRESH_RETRY_DELAYS_MS } from "@/constants/auth/session";
import { waitUnlessAborted } from "@/lib/http/retry-policy";

const statusOf = async (http: AxiosInstance, path: string) => {
  try {
    return (await http.post(path)).status;
  } catch {
    return 0;
  }
};

// Asks our server for new tokens (§12.6): 2xx → true. 401/403 (refresh token invalid or expired) →
// false at once, no retry. Network errors and 5xx retry after 0.5, 1 and 2 s, then give up.
// `http` and `path` are the shop's or the staff console's own (plan 16 §3, D-334).
export async function callRefresh(
  http: AxiosInstance,
  path = "/auth/refresh",
  delays: readonly number[] = REFRESH_RETRY_DELAYS_MS,
): Promise<boolean> {
  for (let attempt = 0; ; attempt += 1) {
    const status = await statusOf(http, path);
    if (status >= 200 && status < 300) return true;
    const retriable = status === 0 || status >= 500;
    const delay = delays[attempt];
    if (!retriable || delay === undefined) return false;
    await waitUnlessAborted(delay);
  }
}
