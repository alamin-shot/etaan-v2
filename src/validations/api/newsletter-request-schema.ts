import { z } from "zod";

import { localeSchema } from "@/validations/api/locale-schema";

// POST /newsletter/subscribe body, checked again on the server (§7.4). Same email rule as the form.
export const newsletterRequestSchema = z.object({
  email: z.email().max(254),
  locale: localeSchema,
});
