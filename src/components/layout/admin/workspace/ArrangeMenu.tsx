"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { CheckboxField } from "@/components/shared/form";
import { useArrangeMenu } from "@/hooks/admin/workspace/use-arrange-menu";
import type { ArrangeMenuProps } from "@/types/components/layout/admin-workspace";

// Under the menu: untick what this account doesn't use.
export function ArrangeMenu(props: ArrangeMenuProps) {
  const state = useArrangeMenu(props);
  const { items, workspace, t, ui } = props;
  return (
    <DialogForm
      state={state}
      label={t.menu.edit}
      variant="ghost"
      title={t.menu.title}
      submit={t.menu.save}
      ui={ui}
    >
      <p className="text-sm text-fg-muted">{t.menu.hint}</p>
      {workspace.favourites.length ? (
        <fieldset>
          <legend className="pb-1 text-sm font-semibold">
            {t.favourites.heading}
          </legend>
          {workspace.favourites.map(({ href, label }, index) => (
            <CheckboxField
              key={href}
              name={`favourites.${index}.shown`}
              label={label}
            />
          ))}
        </fieldset>
      ) : null}
      <fieldset>
        <legend className="sr-only">{t.menu.title}</legend>
        {items.map(({ id, label }, index) => (
          <CheckboxField key={id} name={`items.${index}.shown`} label={label} />
        ))}
      </fieldset>
    </DialogForm>
  );
}
