import type { z } from "zod";

import type { formImageSchema } from "@/validations/admin/form-image-schema";

export type FormImage = z.infer<typeof formImageSchema>;
