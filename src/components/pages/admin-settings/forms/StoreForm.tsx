"use client";

import { BrandFields } from "./BrandFields";
import { EditorForm, FieldCard } from "@/components/shared/admin/editor";
import { TextareaField, TextField } from "@/components/shared/form";
import { SOCIAL_LINKS, STORE_LIMITS } from "@/constants/admin/settings";
import { useStoreForm } from "@/hooks/admin/settings/use-store-form";
import type { StoreFormProps } from "@/types/components/pages/admin-settings";

// Name, phone and address, then the details the shop will show later.
export function StoreForm(props: StoreFormProps) {
  const editor = useStoreForm(props);
  const t = props.t.store;
  return (
    <EditorForm editor={editor} canSave={props.canSave} ui={props.ui}>
      <FieldCard title={t.title} description={t.description}>
        <TextField name="name" label={t.name} required />
        <TextField
          name="phone"
          label={t.phone}
          hint={t.phoneHint}
          inputMode="tel"
        />
        <TextareaField
          name="address"
          label={t.address}
          maxLength={STORE_LIMITS.address}
          rows={3}
        />
      </FieldCard>
      {props.brand ? (
        <BrandFields brand={props.brand} t={props.t.brand} />
      ) : null}
      <FieldCard title={t.more} description={t.moreDescription}>
        <TextField name="email" label={t.email} inputMode="email" />
        <TextField
          name="openingHours"
          label={t.openingHours}
          hint={t.openingHoursHint}
        />
        {SOCIAL_LINKS.map((site) => (
          <TextField
            key={site}
            name={`social.${site}`}
            label={t[site]}
            hint={t.linkHint}
            inputMode="url"
          />
        ))}
      </FieldCard>
    </EditorForm>
  );
}
