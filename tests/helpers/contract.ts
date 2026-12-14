import { expect } from "vitest";
import { z } from "zod";

import { testRouter } from "./mock-router";

const envelope = z.object({ data: z.unknown(), meta: z.unknown().optional() });

// GET through the mock router (English unless the query says otherwise); expects 200.
export async function getOk(
  path: `/${string}`,
  query: Record<string, string | string[]> = {},
) {
  const res = await testRouter({
    method: "GET",
    path,
    query: { locale: "en", ...query },
  });
  expect(res.status).toBe(200);
  return envelope.parse(res.body);
}

// Fails with the schema issues listed, so a contract break is easy to read.
export function expectShape(schema: z.ZodType, value: unknown) {
  const parsed = schema.safeParse(value);
  expect(parsed.success ? [] : parsed.error.issues).toEqual([]);
}
