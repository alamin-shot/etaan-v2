import { z } from "zod";

import { TABLE_DENSITIES } from "@/constants/admin/list";

// The persisted admin shell preferences, checked before use (version 2 added `density`; a
// version 1 value gets the default).
export const persistedAdminUiSchema = z.object({
  navCollapsed: z.boolean(),
  density: z.enum(TABLE_DENSITIES).catch("comfortable"),
  shortcuts: z.boolean().catch(true),
});
