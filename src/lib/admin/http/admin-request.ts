import type { z } from "zod";

import { adminHttp } from "@/lib/admin/http/admin-http";
import { normalizeError } from "@/lib/http/normalize-error";
import { toResult } from "@/lib/http/to-result";
import type { Result } from "@/types/api/result";
import type { ClientRequestConfig } from "@/types/http/client";

// Every staff service goes through here. No automatic retry: staff actions are explicit, and
// the session refresh already retries network errors (§12.6).
export async function adminRequest<S extends z.ZodType>(
  config: ClientRequestConfig,
  schema: S,
): Promise<Result<z.output<S>>> {
  try {
    const { idempotencyKey, ...rest } = config;
    const headers = idempotencyKey
      ? { "Idempotency-Key": idempotencyKey }
      : undefined;
    return toResult(await adminHttp.request({ ...rest, headers }), schema);
  } catch (error) {
    return { ok: false, error: normalizeError(error) };
  }
}
