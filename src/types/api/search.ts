import type { z } from "zod";

import type {
  searchQuerySchema,
  suggestQuerySchema,
  suggestResultSchema,
} from "@/validations/api/search/search-schemas";

export type SearchQuery = z.output<typeof searchQuerySchema>;
export type SearchInput = z.input<typeof searchQuerySchema>;
export type SuggestQuery = z.output<typeof suggestQuerySchema>;
export type SuggestResult = z.infer<typeof suggestResultSchema>;
