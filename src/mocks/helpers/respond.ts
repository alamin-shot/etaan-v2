import type { RawResponse } from "@/types/data-source/request";

// Same envelopes and status codes as the real contract (API-CONTRACTS "Conventions").
export function ok<T>(data: T, meta?: Record<string, unknown>): RawResponse {
  return { status: 200, body: meta ? { data, meta } : { data } };
}

export function noContent(): RawResponse {
  return { status: 204, body: undefined };
}

export function fail(
  status: number,
  code: string,
  message: string,
  fieldErrors?: Record<string, string[]>,
): RawResponse {
  return {
    status,
    body: {
      error: {
        status,
        code,
        message,
        ...(fieldErrors && { fieldErrors }),
        requestId: "mock",
      },
    },
  };
}
