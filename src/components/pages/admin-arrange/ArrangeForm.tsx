"use client";

import { EditorForm } from "@/components/shared/admin/editor/EditorForm";
import { PickedProducts } from "@/components/shared/admin/product/PickedProducts";
import { useArrangeForm } from "@/hooks/admin/products/use-arrange-form";
import type { ArrangeFormProps } from "@/types/components/pages/admin-arrange";

export function ArrangeForm(props: ArrangeFormProps) {
  const editor = useArrangeForm(props);
  const { saved, canSave, picker, t, ui } = props;
  return (
    <EditorForm editor={editor} canSave={canSave} ui={ui}>
      <PickedProducts
        title={`${t.first}: ${saved.category.name}`}
        hint={t.firstHint}
        none={t.none}
        list={t.list}
        picker={picker}
      />
    </EditorForm>
  );
}
