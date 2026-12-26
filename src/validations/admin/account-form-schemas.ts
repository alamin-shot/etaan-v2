import { z } from "zod";

import { STAFF_LIMITS as MAX } from "@/constants/admin/staff";
import type { Messages } from "@/types/i18n/messages";

export const createProfileFormSchema = (
  t: Messages["adminOffice"]["account"]["errors"],
) => z.object({ name: z.string().trim().min(1, t.name).max(MAX.name, t.name) });

export const createPasswordFormSchema = (
  t: Messages["adminOffice"]["account"]["errors"],
) =>
  z.object({
    current: z.string().min(1, t.current),
    password: z
      .string()
      .min(MAX.passwordMin, t.next)
      .max(MAX.passwordMax, t.next),
  });
