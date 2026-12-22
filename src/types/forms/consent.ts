import type { z } from "zod";

import type { consentFormSchema } from "@/validations/consent/consent-form-schema";

export type ConsentFormValues = z.infer<typeof consentFormSchema>;
