import type { z } from "zod";

import type { newsletterRequestSchema } from "@/validations/api/newsletter-request-schema";

// POST /newsletter/subscribe body (204, no response data).
export type NewsletterRequest = z.infer<typeof newsletterRequestSchema>;
