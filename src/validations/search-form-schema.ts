import { z } from "zod";

import { SEARCH_TEXT_MAX, SEARCH_TEXT_MIN } from "@/constants/search/search";
import type { SearchSchemaMessages } from "@/types/forms/search";

// The search field (header dialog and search page). The server checks the text again (§7.4).
export function createSearchSchema(messages: SearchSchemaMessages) {
  return z.object({
    q: z
      .string()
      .trim()
      .min(SEARCH_TEXT_MIN, { error: messages.tooShort })
      .max(SEARCH_TEXT_MAX),
  });
}
