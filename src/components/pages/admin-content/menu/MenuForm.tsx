"use client";

import { MenuColumns } from "./MenuColumns";
import { MenuLinks } from "./MenuLinks";
import { MenuPreview } from "./MenuPreview";
import { EditorForm, FieldCard } from "@/components/shared/admin/editor";
import { TextField } from "@/components/shared/form";
import { MENU_LIMITS } from "@/constants/admin/shop-menu";
import { useMenuForm } from "@/hooks/admin/content/use-menu-form";
import type { MenuFormProps } from "@/types/components/pages/admin-shop-menu";

// Name, first links, columns, sale links, and what customers will read.
export function MenuForm(props: MenuFormProps) {
  const editor = useMenuForm(props);
  const { part, targets, canSave, t, ui } = props;
  const footer = part.id === "footer";
  const texts = { targets, t };
  return (
    <EditorForm editor={editor} canSave={canSave} ui={ui}>
      {footer ? null : (
        <>
          <FieldCard title={t.name}>
            <TextField
              name="label"
              label={t.name}
              hideLabel
              maxLength={MENU_LIMITS.label}
              autoComplete="off"
              required
            />
          </FieldCard>
          <FieldCard title={t.top} description={t.topHint}>
            <MenuLinks name="top" max={MENU_LIMITS.top} {...texts} />
          </FieldCard>
        </>
      )}
      <FieldCard
        title={t.columns}
        description={footer ? t.footerHint : t.columnsHint}
      >
        <MenuColumns footer={footer} {...texts} />
      </FieldCard>
      {footer ? null : (
        <FieldCard title={t.sale} description={t.saleHint}>
          <MenuLinks name="sale" max={MENU_LIMITS.sale} {...texts} />
        </FieldCard>
      )}
      <MenuPreview t={t} />
    </EditorForm>
  );
}
