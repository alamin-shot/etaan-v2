import { AxiosError, CanceledError } from "axios";
import type { AxiosResponse, InternalAxiosRequestConfig } from "axios";

import { BUCKET_MAX_WAIT_MS } from "@/constants/auth/session";
import type { BucketItem, ReplayRequest } from "@/types/http/refresh";

const items: BucketItem[] = [];

const remove = (item: BucketItem) => {
  const index = items.indexOf(item);
  if (index >= 0) items.splice(index, 1);
  item.cleanup();
};

// The first failed answer, as an error the normal error path turns into its AppError (401 code).
const failedWith = (item: BucketItem) =>
  new AxiosError(
    "Session could not be renewed.",
    "ERR_BAD_REQUEST",
    item.config,
    undefined,
    item.response,
  );

// §12.3–12.4: a request whose access token expired waits here while the refresh runs. It leaves
// after 20 s at the latest, or at once when cancelled (AbortSignal).
export function addToBucket(
  config: InternalAxiosRequestConfig,
  response: AxiosResponse,
): Promise<AxiosResponse> {
  return new Promise((resolve, reject) => {
    const signal = config.signal;
    const item: BucketItem = {
      config,
      response,
      resolve,
      reject,
      cleanup: () => {},
    };
    const timer = setTimeout(() => {
      remove(item);
      reject(failedWith(item));
    }, BUCKET_MAX_WAIT_MS);
    const onAbort = () => {
      remove(item);
      reject(new CanceledError(undefined, undefined, config));
    };
    item.cleanup = () => {
      clearTimeout(timer);
      signal?.removeEventListener?.("abort", onAbort);
    };
    signal?.addEventListener?.("abort", onAbort);
    items.push(item);
  });
}

// After the refresh: replay every waiting request once, in the order it failed (FIFO), or reject
// them all when the refresh failed.
export function flushBucket(refreshed: boolean, replay: ReplayRequest) {
  for (const item of items.splice(0)) {
    item.cleanup();
    if (!refreshed) {
      item.reject(failedWith(item));
      continue;
    }
    replay({ ...item.config, retried: true }).then(item.resolve, item.reject);
  }
}

export const bucketSize = () => items.length;
