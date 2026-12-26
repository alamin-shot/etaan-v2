import { z } from "zod";

import { toBdPhone } from "@/lib/auth/to-bd-phone";
import type { Messages } from "@/types/i18n/messages";

export const createJoinFormSchema = (
  t: Messages["adminWork"]["privacy"]["errors"],
) =>
  z.object({
    phone: z.string().refine((text) => toBdPhone(text) !== null, t.phone),
  });
