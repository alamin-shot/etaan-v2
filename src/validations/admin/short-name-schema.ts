import { z } from "zod";

import { WORKSPACE_LIMITS } from "@/constants/admin/workspace";
import type { ShortNameErrors } from "@/types/forms/admin-list-tools";

// The name of a saved view or a favourite.
export const createShortNameSchema = (t: ShortNameErrors) =>
  z.object({
    name: z
      .string()
      .trim()
      .min(1, t.name)
      .max(WORKSPACE_LIMITS.name, t.tooLong),
  });
