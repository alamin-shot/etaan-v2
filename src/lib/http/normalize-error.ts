import { isAxiosError, isCancel } from "axios";

import type { ApiErrorBody, AppError } from "@/types/api/result";

const FALLBACK_MESSAGE = "Something went wrong.";

function isApiErrorBody(body: unknown): body is ApiErrorBody {
  if (typeof body !== "object" || body === null || !("error" in body))
    return false;
  const { error } = body;
  return typeof error === "object" && error !== null && "code" in error;
}

// Turns an error body with a status into our one error shape.
export function errorFromBody(status: number, body: unknown): AppError {
  if (isApiErrorBody(body)) {
    return { ...body.error, status, isNetwork: false, isCancelled: false };
  }
  const code = status >= 500 ? "INTERNAL" : "UNKNOWN";
  return {
    status,
    code,
    message: FALLBACK_MESSAGE,
    isNetwork: false,
    isCancelled: false,
  };
}

// Any thrown failure (network, timeout, cancel, bug) → AppError.
export function normalizeError(error: unknown): AppError {
  if (isCancel(error)) {
    return {
      status: 0,
      code: "CANCELLED",
      message: "",
      isNetwork: false,
      isCancelled: true,
    };
  }
  if (isAxiosError(error) && error.response) {
    return errorFromBody(error.response.status, error.response.data);
  }
  const isNetwork = isAxiosError(error);
  return {
    status: isNetwork ? 0 : 500,
    code: isNetwork ? "UNAVAILABLE" : "INTERNAL",
    message: FALLBACK_MESSAGE,
    isNetwork,
    isCancelled: false,
  };
}
