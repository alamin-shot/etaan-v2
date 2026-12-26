import type { z } from "zod";

import type { LIST_KINDS } from "@/constants/admin/lists";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { Messages } from "@/types/i18n/messages";
import type {
  choiceAddSchema,
  choiceListSchema,
  choiceListWriteSchema,
} from "@/validations/api/admin/choice-list-schemas";

export type ListKind = (typeof LIST_KINDS)[number];
export type ChoiceList = z.infer<typeof choiceListSchema>;
export type ChoiceListWrite = z.infer<typeof choiceListWriteSchema>;
export type ChoiceAdd = z.infer<typeof choiceAddSchema>;
export type ListsText = Messages["adminLists"];

/** What a form or filter offers, and the names of everything that was ever chosen. */
export type ListChoices = {
  options: FilterOption[];
  names: Readonly<Record<string, string>>;
};

/** The choices built into the shop, used while the lists are switched off. */
export type FixedChoices<K extends string> = {
  kind: ListKind;
  ids: readonly K[];
  names: Readonly<Record<K, string>>;
};
