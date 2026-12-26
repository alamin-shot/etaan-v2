"use client";

import { MenuLinks } from "./MenuLinks";
import { OrderedList } from "@/components/shared/admin/editor";
import { CheckboxField, TextField } from "@/components/shared/form";
import { MENU_LIMITS } from "@/constants/admin/shop-menu";
import { newMenuColumn } from "@/lib/admin/content/menu-form";
import type { MenuColumnsProps } from "@/types/components/pages/admin-shop-menu";

// Columns with a title and their links; the footer keeps its two.
export function MenuColumns({ footer, targets, t }: MenuColumnsProps) {
  return (
    <OrderedList
      name="columns"
      itemName={t.column}
      max={footer ? MENU_LIMITS.footerColumns : MENU_LIMITS.columns}
      add={t.addColumn}
      empty={newMenuColumn}
      t={t.list}
    >
      {(path) => (
        <>
          <TextField
            name={`${path}.title`}
            label={t.columnTitle}
            maxLength={MENU_LIMITS.label}
            autoComplete="off"
            required
          />
          <CheckboxField name={`${path}.shown`} label={t.shown} />
          <MenuLinks
            name={`${path}.links`}
            max={MENU_LIMITS.links}
            targets={targets}
            t={t}
          />
        </>
      )}
    </OrderedList>
  );
}
