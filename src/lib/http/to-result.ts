import type { AxiosResponse } from "axios";
import type { z } from "zod";

import { errorFromBody } from "@/lib/http/normalize-error";
import type { Result } from "@/types/api/result";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const INVALID_RESPONSE = {
  status: 500,
  code: "INTERNAL",
  message: "Something went wrong.",
  isNetwork: false,
  isCancelled: false,
};

// Our server's answer → Result, with `data` checked against the contract schema (204 = no data).
export function toResult<S extends z.ZodType>(
  response: AxiosResponse,
  schema: S,
): Result<z.output<S>> {
  const { status, data: body } = response;
  if (status < 200 || status >= 300)
    return { ok: false, error: errorFromBody(status, body) };
  const parsed = schema.safeParse(
    status === 204 || !isRecord(body) ? undefined : body.data,
  );
  if (!parsed.success) return { ok: false, error: INVALID_RESPONSE };
  return { ok: true, data: parsed.data, meta: undefined };
}
