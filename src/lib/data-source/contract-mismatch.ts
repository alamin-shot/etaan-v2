import "server-only";

import type { z } from "zod";

import { serverLog } from "@/lib/log/server-log";
import type { AppError } from "@/types/api/result";
import type { DataSourceRequest } from "@/types/data-source/request";

// A response that breaks our contract (D-213): logged with field paths and issue codes only
// (never values), and handed to the caller as a plain INTERNAL error.
export function contractMismatch(
  request: DataSourceRequest,
  error: z.ZodError,
): AppError {
  serverLog("error", "contract_mismatch", {
    method: request.method,
    path: request.path,
    issues: error.issues
      .slice(0, 5)
      .map((issue) => `${issue.path.join(".") || "(root)"}:${issue.code}`)
      .join(","),
    issueCount: error.issues.length,
  });
  return {
    status: 500,
    code: "INTERNAL",
    message: "Something went wrong.",
    isNetwork: false,
    isCancelled: false,
  };
}
