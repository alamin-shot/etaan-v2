"use client";

import { Form, TextField } from "@/components/shared/form";
import { SavedView } from "@/components/shared/admin/list/views/SavedView";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useSavedViews } from "@/hooks/admin/orders/use-saved-views";
import type { SavedViewsProps } from "@/types/components/pages/admin-orders";

// Named filters above the list; "Save this view" keeps the one that shows now.
export function SavedViews({ t, errors, ui }: SavedViewsProps) {
  const { views, remove, canSave, form, onSubmit, dialog } =
    useSavedViews(errors);
  if (!views.length && !canSave) return null;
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
        <Button size="sm" variant="ghost" onClick={dialog.onOpen}>
          {t.save}
        </Button>
      ) : null}
      <Modal
        open={dialog.open}
        onClose={dialog.onClose}
        title={t.title}
        closeLabel={ui.confirm.cancel}
      >
        <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
          <TextField
            name="name"
            label={t.name}
            hint={t.hint}
            autoComplete="off"
            maxLength={30}
          />
          <Button type="submit">{t.submit}</Button>
        </Form>
      </Modal>
    </nav>
  );
}
