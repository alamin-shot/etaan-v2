import type { z } from "zod";

import type { RawSearchParams } from "@/types/params/listing";

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

// An admin list URL → a valid query (§13.2). A bad value (typo, old link) is dropped on its own, so
// the other filters still apply.
export function parseListParams<S extends z.ZodObject>(
  schema: S,
  params: RawSearchParams,
): z.output<S> {
  const kept: Record<string, string> = {};
  for (const [name, field] of Object.entries(schema.shape)) {
    const value = first(params[name]);
    if (value !== undefined && field.safeParse(value).success)
      kept[name] = value;
  }
  return schema.parse(kept);
}
