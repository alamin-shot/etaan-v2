import "server-only";

import type { z } from "zod";

import { jsonError } from "@/lib/api-proxy/json-response";

// 422 VALIDATION_FAILED with one "INVALID" code per failing field (no details echoed back).
export function validationFailed(error: z.ZodError, requestId: string) {
  const fields = new Set(
    error.issues.map((issue) => String(issue.path[0] ?? "(root)")),
  );
  const fieldErrors = Object.fromEntries(
    [...fields].map((field) => [field, ["INVALID"]]),
  );
  return jsonError(
    {
      status: 422,
      code: "VALIDATION_FAILED",
      message: "Invalid request.",
      fieldErrors,
      isNetwork: false,
      isCancelled: false,
    },
    requestId,
  );
}
