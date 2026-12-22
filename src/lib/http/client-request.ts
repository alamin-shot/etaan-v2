import type { z } from "zod";

import { clientHttp } from "@/lib/http/client-http";
import { normalizeError } from "@/lib/http/normalize-error";
import {
  backoffMs,
  shouldRetry,
  waitUnlessAborted,
} from "@/lib/http/retry-policy";
import { toResult } from "@/lib/http/to-result";
import type { AppError, Result } from "@/types/api/result";
import type { ClientRequestConfig } from "@/types/http/client";

const CANCELLED: AppError = {
  status: 0,
  code: "CANCELLED",
  message: "",
  isNetwork: false,
  isCancelled: true,
};

// Every client service goes through here: our own server only, retry policy, cancellation (AbortSignal).
export async function clientRequest<S extends z.ZodType>(
  config: ClientRequestConfig,
  schema: S,
): Promise<Result<z.output<S>>> {
  const idempotent = config.idempotent ?? config.method === "GET";
  for (let attempt = 0; ; attempt += 1) {
    let result: Result<z.output<S>>;
    try {
      const { idempotencyKey, ...rest } = config;
      const headers = idempotencyKey
        ? { "Idempotency-Key": idempotencyKey }
        : undefined;
      result = toResult(await clientHttp.request({ ...rest, headers }), schema);
    } catch (error) {
      result = { ok: false, error: normalizeError(error) };
    }
    if (result.ok || !shouldRetry(result.error, attempt, idempotent))
      return result;
    const waited = await waitUnlessAborted(backoffMs(attempt), config.signal);
    if (!waited) return { ok: false, error: CANCELLED };
  }
}
