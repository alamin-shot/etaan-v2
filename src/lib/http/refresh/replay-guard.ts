import { AxiosError } from "axios";
import type { AxiosResponse } from "axios";

const SAFE_METHODS = ["get", "head"];

// §12.12: GET/HEAD may be replayed after a refresh. A write (POST, PUT, PATCH, DELETE) only
// with an Idempotency-Key, so the server can recognise a repeat and never act twice.
export function canReplay(response: AxiosResponse) {
  const method = (response.config.method ?? "get").toLowerCase();
  if (SAFE_METHODS.includes(method)) return true;
  return Boolean(response.config.headers.get("Idempotency-Key"));
}

// The clear error for a write that was not replayed: code NOT_REPLAYED (client-only code,
// API-CONTRACTS "Conventions"). The session is renewed anyway; the user can simply try again.
export function notReplayed(response: AxiosResponse) {
  const body = {
    error: {
      status: 401,
      code: "NOT_REPLAYED",
      message: "Your session was renewed. Please try again.",
    },
  };
  return new AxiosError(
    "Not replayed without an Idempotency-Key.",
    "ERR_BAD_REQUEST",
    response.config,
    undefined,
    { ...response, data: body },
  );
}
