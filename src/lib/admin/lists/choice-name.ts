import type { ListChoices } from "@/types/admin/lists";

// The name of a chosen entry; a hidden one keeps its name, an unknown one shows its id.
export const choiceName = ({ names }: Pick<ListChoices, "names">, id: string) =>
  names[id] ?? id;
