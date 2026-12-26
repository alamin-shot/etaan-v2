import { z } from "zod";

import type { TextFormRules } from "@/types/forms/admin-text";

// One required line or paragraph: a note, a reason, a reference.
export const createTextFormSchema = ({ max, message }: TextFormRules) =>
  z.object({ text: z.string().trim().min(1, message).max(max, message) });
