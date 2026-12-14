import "server-only";

import type { z } from "zod";

import { contractMismatch } from "@/lib/data-source/contract-mismatch";
import { fetchEnvelope } from "@/lib/data-source/fetch-envelope";
import type { Result } from "@/types/api/result";
import type { DataSourceRequest } from "@/types/data-source/request";

// Like callDataSource, for endpoints whose envelope also has `meta` (pagination, facets).
export async function callDataSourceWithMeta<
  D extends z.ZodType,
  M extends z.ZodType,
>(
  request: DataSourceRequest,
  dataSchema: D,
  metaSchema: M,
): Promise<Result<z.output<D>, z.output<M>>> {
  const outcome = await fetchEnvelope(request);
  if (!outcome.ok) return outcome;
  const data = dataSchema.safeParse(outcome.data);
  if (!data.success)
    return { ok: false, error: contractMismatch(request, data.error) };
  const meta = metaSchema.safeParse(outcome.meta);
  if (!meta.success)
    return { ok: false, error: contractMismatch(request, meta.error) };
  return { ok: true, data: data.data, meta: meta.data };
}
