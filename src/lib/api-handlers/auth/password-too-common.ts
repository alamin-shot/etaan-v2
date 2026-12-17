import "server-only";

import { jsonError } from "@/lib/api-proxy/json-response";

// 422 with fieldErrors.password = ["PASSWORD_TOO_COMMON"] (API-CONTRACTS "Password policy").
export function passwordTooCommon(requestId: string) {
  return jsonError(
    {
      status: 422,
      code: "VALIDATION_FAILED",
      message: "Invalid request.",
      fieldErrors: { password: ["PASSWORD_TOO_COMMON"] },
      isNetwork: false,
      isCancelled: false,
    },
    requestId,
  );
}
