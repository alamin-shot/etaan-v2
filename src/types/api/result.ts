// Standard error shape for the whole app (§11.4, API-CONTRACTS "Conventions").
export type AppError = {
  status: number;
  code: string;
  message: string;
  fieldErrors?: Record<string, string[]>;
  requestId?: string;
  /** Facts for the text ("spend at least …"); check the shape before use. */
  meta?: Record<string, unknown>;
  isNetwork: boolean;
  isCancelled: boolean;
};

// Serializable result returned by services; cached functions never throw custom errors (Part 1 §4).
// `meta` carries the envelope's meta (pagination, facets) when the endpoint has one.
export type Result<T, M = undefined> =
  { ok: true; data: T; meta: M } | { ok: false; error: AppError };

export type ApiSuccessBody<T> = { data: T; meta?: Record<string, unknown> };

export type ApiErrorBody = {
  error: Omit<AppError, "isNetwork" | "isCancelled">;
};
