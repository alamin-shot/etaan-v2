import type { RawSearchParams } from "@/types/params/listing";

// First value of a search param ("?a=1&a=2" → "1"); undefined when missing.
export function readParam(raw: RawSearchParams, key: string) {
  const value = raw[key];
  return Array.isArray(value) ? value[0] : value;
}
