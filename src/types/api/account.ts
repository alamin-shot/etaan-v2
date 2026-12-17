import type { z } from "zod";

import type {
  contactSendSchema,
  contactVerifySchema,
} from "@/validations/api/account/contact-schemas";
import type { profileUpdateSchema } from "@/validations/api/account/profile-schemas";

// Account contract types (D-241, D-247), inferred from the Zod contract schemas.
export type ProfileUpdate = z.infer<typeof profileUpdateSchema>;
export type ContactSendRequest = z.infer<typeof contactSendSchema>;
export type ContactVerifyRequest = z.infer<typeof contactVerifySchema>;
