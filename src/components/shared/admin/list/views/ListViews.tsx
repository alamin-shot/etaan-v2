"use client";

import { SavedView } from "./SavedView";
import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { FormAlert, TextField } from "@/components/shared/form";
import { WORKSPACE_LIMITS } from "@/constants/admin/workspace";
import { useListViews } from "@/hooks/admin/workspace/use-list-views";
import type { ListViewsProps } from "@/types/components/shared/admin-workspace";

// The account's saved views above a list; "Save this view" keeps the one that shows now.
export function ListViews(props: ListViewsProps) {
  const { views, remove, canSave, form, error } = useListViews(props);
  const { t, ui } = props;
  if (!props.views || (!views.length && !canSave)) return null;
  return (
    <nav aria-label={t.heading} className="flex flex-wrap items-center gap-2">
      {views.map((view) => (
        <SavedView
          key={view.name}
          view={view}
          onRemove={remove}
          removeLabel={t.remove}
        />
      ))}
      {canSave ? (
        <DialogForm
          state={form}
          label={t.save}
          variant="ghost"
          title={t.title}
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
        </DialogForm>
      ) : null}
      {error ? <FormAlert tone="error">{error}</FormAlert> : null}
    </nav>
  );
}
