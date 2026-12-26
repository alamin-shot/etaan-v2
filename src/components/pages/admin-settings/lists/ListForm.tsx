"use client";

import { ListEntries } from "./ListEntries";
import { EditorForm } from "@/components/shared/admin/editor";
import { useListForm } from "@/hooks/admin/lists/use-list-form";
import type { ListFormProps } from "@/types/components/pages/admin-lists";

export function ListForm(props: ListFormProps) {
  const { list, canSave, t, ui } = props;
  return (
    <EditorForm editor={useListForm(props)} canSave={canSave} ui={ui}>
      <ListEntries kind={list.kind} t={t} />
    </EditorForm>
  );
}
