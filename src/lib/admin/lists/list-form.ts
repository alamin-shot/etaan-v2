import { NEW_COLOUR } from "@/constants/admin/lists";
import { toSizes } from "@/lib/admin/lists/to-sizes";
import type {
  ChoiceList,
  ChoiceListWrite,
  ListKind,
} from "@/types/admin/lists";
import type { ChoiceListValues } from "@/types/forms/admin-lists";

// A saved list ⇄ its form. An empty `entry` is a new one; `uses` only decides what may be removed.
export const toListForm = ({ items }: ChoiceList): ChoiceListValues => ({
  items: items.map(({ id, name, uses, hidden, swatch, sizes }) => ({
    entry: id,
    uses,
    name,
    shown: !hidden,
    swatch: swatch ?? "",
    sizes: sizes?.join(", ") ?? "",
  })),
});

export const newListEntry = (
  kind: ListKind,
): ChoiceListValues["items"][number] => ({
  entry: "",
  uses: 0,
  name: "",
  shown: true,
  swatch: kind === "colours" ? NEW_COLOUR : "",
  sizes: "",
});

export const toListWrite = (
  kind: ListKind,
  { items }: ChoiceListValues,
  version: number,
): ChoiceListWrite => ({
  version,
  items: items.map(({ entry, name, shown, swatch, sizes }) => ({
    id: entry || null,
    name,
    hidden: !shown,
    ...(kind === "colours" && { swatch }),
    ...(kind === "size-sets" && { sizes: toSizes(sizes) }),
  })),
});
