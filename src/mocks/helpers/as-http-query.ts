import type { QueryValue } from "@/types/data-source/request";

// Mocks receive the query exactly as HTTP would deliver it: strings, repeated keys as string[].
export function asHttpQuery(query: Record<string, QueryValue> = {}) {
  const out: Record<string, string | string[]> = {};
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined) continue;
    out[key] = Array.isArray(value) ? value.map(String) : String(value);
  }
  return out;
}
