import type { HttpMethod } from "@/types/data-source/request";

// A browser request to our own /api (§11.2). `idempotent` allows retries for non-GET requests.
export type ClientRequestConfig = {
  method: HttpMethod;
  url: `/${string}`;
  params?: Record<string, string | number | boolean | string[] | undefined>;
  data?: unknown;
  signal?: AbortSignal;
  idempotent?: boolean;
};
