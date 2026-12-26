import type { ChoiceList, ListKind, ListsText } from "@/types/admin/lists";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { RawSearchParams } from "@/types/params/listing";

export type ListsDataProps = { searchParams: Promise<RawSearchParams> };

export type ListFormProps = {
  list: ChoiceList;
  canSave: boolean;
  t: ListsText;
  ui: AdminUiText;
};

export type ListEntriesProps = { kind: ListKind; t: ListsText };

export type ListEntryProps = ListEntriesProps & { path: string; uses: number };
