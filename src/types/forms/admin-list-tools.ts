import type { z } from "zod";

import type { listSettingsSchema } from "@/validations/admin/list-settings-schema";
import type { menuChoiceSchema } from "@/validations/admin/menu-choice-schema";
import type { createShortNameSchema } from "@/validations/admin/short-name-schema";

export type ListSettingsValues = z.input<typeof listSettingsSchema>;
export type MenuChoiceValues = z.input<typeof menuChoiceSchema>;

export type ShortNameErrors = { name: string; tooLong: string };
export type ShortNameValues = z.input<ReturnType<typeof createShortNameSchema>>;
