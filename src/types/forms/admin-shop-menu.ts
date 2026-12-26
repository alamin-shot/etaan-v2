import type { z } from "zod";

import type { createMenuFormSchema } from "@/validations/admin/shop-menu-form-schema";

export type MenuFormValues = z.infer<ReturnType<typeof createMenuFormSchema>>;
export type MenuLinkValues = MenuFormValues["top"][number];
