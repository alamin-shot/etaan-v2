import "server-only";

import { readLists } from "@/lib/admin/lists/read-lists";
import type { FixedChoices, ListChoices } from "@/types/admin/lists";

// The choices of one list: the shop's own, else the built-in ones.
export async function listChoices<K extends string>({
  kind,
  ids,
  names,
}: FixedChoices<K>): Promise<ListChoices> {
  const own = (await readLists())?.find((list) => list.kind === kind)?.items;
  if (!own) {
    return {
      options: ids.map((value) => ({ value, label: names[value] })),
      names,
    };
  }
  return {
    options: own
      .filter(({ hidden }) => !hidden)
      .map(({ id, name }) => ({ value: id, label: name })),
    names: {
      ...names,
      ...Object.fromEntries(own.map(({ id, name }) => [id, name])),
    },
  };
}
