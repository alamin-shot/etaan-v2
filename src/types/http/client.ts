import type { HttpMethod } from "@/types/data-source/request";

// A browser request to our own server (§11.2, D-297). `idempotent` allows retries for non-GET requests.
export type ClientRequestConfig = {
  method: HttpMethod;
  url: `/${string}`;
  params?: Record<string, string | number | boolean | string[] | undefined>;
  data?: unknown;
  signal?: AbortSignal;
  timeout?: number;
  idempotent?: boolean;
  // Sent as `Idempotency-Key`; required for a write to be replayed after a refresh (§12.12).
  idempotencyKey?: string;
};
