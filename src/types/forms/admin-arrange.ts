import type { z } from "zod";

import type { createArrangeSchema } from "@/validations/admin/arrange-form-schema";

export type ArrangeValues = z.infer<ReturnType<typeof createArrangeSchema>>;
