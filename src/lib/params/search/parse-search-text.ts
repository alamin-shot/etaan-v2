import { SEARCH_TEXT_MAX, SEARCH_TEXT_MIN } from "@/constants/search/search";
import { readParam } from "@/lib/params/listing/read-param";
import type { RawSearchParams } from "@/types/params/listing";

// `?q=` → clean search text, or undefined when there is nothing usable to search for.
export function parseSearchText(raw: RawSearchParams) {
  const text = (readParam(raw, "q") ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, SEARCH_TEXT_MAX);
  return text.length >= SEARCH_TEXT_MIN ? text : undefined;
}
