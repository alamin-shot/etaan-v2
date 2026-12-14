import type { z } from "zod";

import { fail } from "@/mocks/helpers/respond";

// Parses a query or body with a contract schema; failure → 422 VALIDATION_FAILED with field errors.
export function validateInput<S extends z.ZodType>(schema: S, input: unknown) {
  const parsed = schema.safeParse(input ?? {});
  if (parsed.success) return { ok: true as const, value: parsed.data };
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path.join(".") || "(root)";
    fieldErrors[field] = [
      ...(fieldErrors[field] ?? []),
      issue.code.toUpperCase(),
    ];
  }
  return {
    ok: false as const,
    response: fail(422, "VALIDATION_FAILED", "Invalid request.", fieldErrors),
  };
}
