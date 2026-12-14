import type { AppError } from "@/types/api/result";

export const MAX_RETRIES = 3;
const BASE_DELAY_MS = 300;

// §12.6: network errors and 5xx retry with exponential backoff; 4xx (incl. 401/403) never.
// Only idempotent requests retry, so a write is never sent twice by accident.
export function shouldRetry(
  error: AppError,
  attempt: number,
  idempotent: boolean,
) {
  if (!idempotent || attempt >= MAX_RETRIES || error.isCancelled) return false;
  return error.isNetwork || error.status >= 500;
}

// 300, 600, 1200 ms (+ up to 100 ms jitter so many tabs do not retry in step).
export function backoffMs(attempt: number, random = Math.random) {
  return BASE_DELAY_MS * 2 ** attempt + Math.floor(random() * 100);
}

// Resolves after `ms`, or false at once when the request is cancelled meanwhile.
export function waitUnlessAborted(ms: number, signal?: AbortSignal) {
  return new Promise<boolean>((resolve) => {
    if (signal?.aborted) return resolve(false);
    const timer = setTimeout(() => resolve(true), ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      resolve(false);
    });
  });
}
