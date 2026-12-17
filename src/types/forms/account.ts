import type { z } from "zod";

import type { createNameFormSchema } from "@/validations/account/name-form-schema";

// The /account name form (D-247).
export type NameFormValues = z.infer<ReturnType<typeof createNameFormSchema>>;
