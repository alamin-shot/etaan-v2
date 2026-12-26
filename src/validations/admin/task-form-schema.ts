import { z } from "zod";

import { TASK_TEXT_MAX } from "@/constants/admin/tasks";
import type { Messages } from "@/types/i18n/messages";

export const createTaskFormSchema = (
  t: Messages["adminWork"]["tasks"]["errors"],
) =>
  z.object({
    text: z.string().trim().min(1, t.text).max(TASK_TEXT_MAX, t.text),
    personId: z.string().min(1, t.person),
    due: z.object({ day: z.string(), time: z.string() }),
  });
