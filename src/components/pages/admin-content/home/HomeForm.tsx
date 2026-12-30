"use client";

import { SectionList } from "./SectionList";
import { EditorForm } from "@/components/shared/admin/editor";
import { useHomeForm } from "@/hooks/admin/content/use-home-form";
import type { HomeFormProps } from "@/types/components/pages/admin-content";

export function HomeForm(props: HomeFormProps) {
  const editor = useHomeForm(props);
  const { canSave, ui, t, photos, categories, collections, sorts, videos } =
    props;
  return (
    <EditorForm editor={editor} canSave={canSave} ui={ui}>
      <SectionList {...{ t, photos, categories, collections, sorts, videos }} />
    </EditorForm>
  );
}
