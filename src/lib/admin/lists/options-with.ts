import { choiceName } from "@/lib/admin/lists/choice-name";
import type { ListChoices } from "@/types/admin/lists";

// The offered choices, plus those already chosen that were hidden since.
export function optionsWith(choices: ListChoices, chosen: readonly string[]) {
  const offered = new Set(choices.options.map(({ value }) => value));
  const kept = chosen.filter((id) => id && !offered.has(id));
  return [
    ...choices.options,
    ...kept.map((value) => ({ value, label: choiceName(choices, value) })),
  ];
}
