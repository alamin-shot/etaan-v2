import type { z } from "zod";

import type { createTextFormSchema } from "@/validations/admin/text-form-schemas";

export type TextFormRules = { max: number; message: string };
export type TextFormValues = z.infer<ReturnType<typeof createTextFormSchema>>;
