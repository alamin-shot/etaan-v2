import type { Result } from "@/types/api/result";

// Same NOT_FOUND a backend would give, for input rejected before any call (bad slug or path).
export function notFoundResult<T>(): Result<T> {
  return {
    ok: false,
    error: {
      status: 404,
      code: "NOT_FOUND",
      message: "Not found.",
      isNetwork: false,
      isCancelled: false,
    },
  };
}
