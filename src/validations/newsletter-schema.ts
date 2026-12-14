import { z } from "zod";

import type { NewsletterSchemaMessages } from "@/types/forms/newsletter";

// Footer newsletter sign-up (D-145). The same schema validates the server handler in M3.
export function createNewsletterSchema(messages: NewsletterSchemaMessages) {
  return z.object({
    email: z.email({ error: messages.invalidEmail }).max(254),
  });
}
