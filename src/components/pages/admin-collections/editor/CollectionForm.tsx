"use client";

import { EditorForm } from "@/components/shared/admin/editor/EditorForm";
import { FieldCard } from "@/components/shared/admin/editor/FieldCard";
import { PickedProducts } from "@/components/shared/admin/product/PickedProducts";
import { CheckboxField, TextField } from "@/components/shared/form";
import { COLLECTION_LIMITS } from "@/constants/admin/product-tools";
import { useCollectionForm } from "@/hooks/admin/products/use-collection-form";
import type { CollectionFormProps } from "@/types/components/pages/admin-product-tools";

// Name, on or off, and the products in order.
export function CollectionForm(props: CollectionFormProps) {
  const editor = useCollectionForm(props);
  const { saved, canSave, picker, t, ui } = props;
  const f = t.form;
  return (
    <EditorForm
      editor={editor}
      isNew={!saved}
      again
      canSave={canSave}
      draft={{
        name: `collection-${saved?.id ?? "new"}`,
        version: saved?.version ?? 0,
      }}
      ui={ui}
    >
      <FieldCard title={f.title}>
        <TextField
          name="name"
          label={f.name}
          hint={f.nameHint}
          autoComplete="off"
          maxLength={COLLECTION_LIMITS.name}
          required
        />
        <CheckboxField name="active" label={f.active} />
        <p className="text-xs text-fg-muted">{f.activeHint}</p>
      </FieldCard>
      <PickedProducts
        title={f.products}
        hint={f.productsHint}
        none={f.none}
        list={t.list}
        picker={picker}
      />
    </EditorForm>
  );
}
