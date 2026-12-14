import "server-only";

import type { z } from "zod";

import { contractMismatch } from "@/lib/data-source/contract-mismatch";
import { fetchEnvelope } from "@/lib/data-source/fetch-envelope";
import type { Result } from "@/types/api/result";
import type { DataSourceRequest } from "@/types/data-source/request";

// Server-side entry for every backend call: mock or real, always a serializable Result.
// `data` is checked against our contract schema (D-213). Real-backend converters (D-074) slot in
// here once the backend's shapes are known. For 204 responses pass `z.undefined()`.
export async function callDataSource<S extends z.ZodType>(
  request: DataSourceRequest,
  schema: S,
): Promise<Result<z.output<S>>> {
  const outcome = await fetchEnvelope(request);
  if (!outcome.ok) return outcome;
  const parsed = schema.safeParse(outcome.data);
  if (!parsed.success) {
    return { ok: false, error: contractMismatch(request, parsed.error) };
  }
  return { ok: true, data: parsed.data, meta: undefined };
}
