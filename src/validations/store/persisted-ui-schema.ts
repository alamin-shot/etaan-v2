import { z } from "zod";

import { LOGIN_PROMPT_IDS } from "@/constants/auth/login-prompts";

// What may come back from localStorage for the `ui` store (anything else is dropped).
export const persistedUiSchema = z.object({
  promptDismissals: z.partialRecord(
    z.enum(LOGIN_PROMPT_IDS),
    z.number().int().positive(),
  ),
});
