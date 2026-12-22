import { AxiosError, CanceledError } from "axios";
import type { InternalAxiosRequestConfig } from "axios";

// Stops waiting for a Server Function when the request is cancelled or its time is up. The call
// itself cannot be taken back; its answer is dropped.
export function abortable<T>(
  work: Promise<T>,
  config: InternalAxiosRequestConfig,
): Promise<T> {
  const { signal, timeout } = config;
  return new Promise((resolve, reject) => {
    const onAbort = () =>
      reject(new CanceledError(undefined, undefined, config));
    const timer = timeout
      ? setTimeout(
          () => reject(new AxiosError("Timeout", "ECONNABORTED", config)),
          timeout,
        )
      : undefined;
    if (signal?.aborted) onAbort();
    signal?.addEventListener?.("abort", onAbort);
    void work.then(resolve, reject).finally(() => {
      clearTimeout(timer);
      signal?.removeEventListener?.("abort", onAbort);
    });
  });
}
