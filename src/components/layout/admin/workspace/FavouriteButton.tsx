"use client";

import { FormDialog } from "@/components/shared/admin/editor/FormDialog";
import { TextField } from "@/components/shared/form";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { WORKSPACE_LIMITS } from "@/constants/admin/workspace";
import { useFavourite } from "@/hooks/admin/workspace/use-favourite";
import type { FavouriteButtonProps } from "@/types/components/layout/admin-workspace";

// The star in the top bar: this page, with its filters, at the top of the menu.
export function FavouriteButton(props: FavouriteButtonProps) {
  const { form, marked, toggle, off } = useFavourite(props);
  const { t, ui } = props;
  return (
    <>
      <IconButton
        label={marked ? t.remove : t.add}
        aria-pressed={marked}
        disabled={off}
        onClick={toggle}
        className="text-fg-muted aria-pressed:text-accent max-sm:hidden"
        icon={
          <Icon
            name="star"
            size={20}
            className={marked ? "fill-current" : undefined}
          />
        }
      />
      <FormDialog
        open={form.dialog.open}
        onClose={form.dialog.onClose}
        title={t.title}
        form={form.form}
        onSubmit={form.onSubmit}
        action={form.action}
        submit={t.submit}
        ui={ui}
      >
        <TextField
          name="name"
          label={t.name}
          hint={t.hint}
          autoComplete="off"
          maxLength={WORKSPACE_LIMITS.name}
        />
      </FormDialog>
    </>
  );
}
