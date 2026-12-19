import type { z } from "zod";

import type { imageSchema } from "@/validations/api/common-schemas";

// One picture as every API answers it: address, alt text and its pixel size.
export type ApiImage = z.infer<typeof imageSchema>;
