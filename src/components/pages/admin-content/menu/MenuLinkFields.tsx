"use client";

import { CheckboxField, TextField } from "@/components/shared/form";
import { Select } from "@/components/ui/select";
import { MENU_LIMITS } from "@/constants/admin/shop-menu";
import { useLinkTarget } from "@/hooks/admin/content/use-link-target";
import type { MenuLinkFieldsProps } from "@/types/components/pages/admin-shop-menu";

// Text, address (typed or chosen) and whether customers see it.
export function MenuLinkFields({ path, targets, t }: MenuLinkFieldsProps) {
  const choose = useLinkTarget(path, targets);
  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        <TextField
          name={`${path}.label`}
          label={t.label}
          maxLength={MENU_LIMITS.label}
          autoComplete="off"
          required
        />
        <TextField
          name={`${path}.href`}
          label={t.href}
          placeholder="/c/men/shirts"
          autoComplete="off"
          required
        />
        <Select
          label={t.choose}
          placeholder={t.choose}
          options={targets}
          value=""
          onChange={choose}
        />
      </div>
      <CheckboxField name={`${path}.shown`} label={t.shown} />
    </>
  );
}
