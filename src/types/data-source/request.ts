import type { AppError } from "@/types/api/result";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type QueryValue = string | number | boolean | string[] | undefined;

export type DataSourceRequest = {
  method: HttpMethod;
  path: `/${string}`;
  query?: Record<string, QueryValue>;
  body?: unknown;
  headers?: Record<string, string>;
};

// What both the mock router and the real backend hand back before it becomes a Result.
export type RawResponse = { status: number; body: unknown };

export type DataSourceFetcher = (
  request: DataSourceRequest,
) => Promise<RawResponse>;

// A 2xx envelope split into its raw parts (validated afterwards), or the normalised error.
export type EnvelopeOutcome =
  { ok: true; data: unknown; meta: unknown } | { ok: false; error: AppError };
