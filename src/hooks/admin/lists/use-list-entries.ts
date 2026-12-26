"use client";

import { useWatch } from "react-hook-form";

import { useFormList } from "@/hooks/admin/common/use-form-list";
import { newListEntry } from "@/lib/admin/lists/list-form";
import type { ListKind } from "@/types/admin/lists";
import type { ChoiceListValues } from "@/types/forms/admin-lists";

// The rows of the list and what stands in them now.
export function useListEntries(kind: ListKind) {
  const list = useFormList("items");
  const values = useWatch<ChoiceListValues, "items">({ name: "items" });
  return { list, values, add: () => list.add(newListEntry(kind)) };
}
