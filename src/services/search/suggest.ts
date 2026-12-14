import { clientRequest } from "@/lib/http/client-request";
import { suggestResultSchema } from "@/validations/api/search/search-schemas";
import type { SuggestQuery } from "@/types/api/search";

// Browser: search suggestions while typing (≥ 2 characters). Pass the hook's AbortSignal so an
// older request is cancelled when the text changes.
export function suggest(query: SuggestQuery, signal?: AbortSignal) {
  return clientRequest(
    { method: "GET", url: "/search/suggest", params: query, signal },
    suggestResultSchema,
  );
}
