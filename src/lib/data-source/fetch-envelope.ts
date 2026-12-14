import "server-only";

import { resolveDataSource } from "@/lib/data-source/resolve-data-source";
import { errorFromBody, normalizeError } from "@/lib/http/normalize-error";
import type {
  DataSourceRequest,
  EnvelopeOutcome,
} from "@/types/data-source/request";

const NO_CONTENT = 204;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

// Mock or real (decided only in the resolver), as the raw `data` and `meta` of a 2xx envelope.
export async function fetchEnvelope(
  request: DataSourceRequest,
): Promise<EnvelopeOutcome> {
  try {
    const fetcher = await resolveDataSource();
    const { status, body } = await fetcher(request);
    if (status < 200 || status >= 300) {
      return { ok: false, error: errorFromBody(status, body) };
    }
    if (status === NO_CONTENT || !isRecord(body)) {
      return { ok: true, data: undefined, meta: undefined };
    }
    return { ok: true, data: body.data, meta: body.meta };
  } catch (error) {
    return { ok: false, error: normalizeError(error) };
  }
}
