import type { z } from "zod";

import type { imageSchema } from "@/validations/api/common-schemas";

export type ShopImage = z.infer<typeof imageSchema>;
