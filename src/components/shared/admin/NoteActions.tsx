"use client";

import { ConfirmAction } from "@/components/shared/admin/editor/ConfirmAction";
import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { TextareaField } from "@/components/shared/form";
import { ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import { useNoteEdit } from "@/hooks/admin/common/use-note-edit";
import { fill } from "@/lib/text/fill";
import type { NoteActionsProps } from "@/types/components/shared/admin-panel";

const service = () => import("@/services/admin/notes");

// Correct or delete one's own note.
export function NoteActions(props: NoteActionsProps) {
  const { owner, note, t, ui } = props;
  const state = useNoteEdit(props);
  return (
    <span className="flex gap-1">
      <DialogForm
        state={state}
        label={t.edit}
        labelNamed={fill(t.editNamed, { text: note.text.slice(0, 40) })}
        variant="ghost"
        title={t.title}
        submit={t.save}
        ui={ui}
      >
        <TextareaField
          name="text"
          label={t.text}
          rows={3}
          maxLength={ORDER_TEXT_LIMITS.note}
        />
      </DialogForm>
      <ConfirmAction
        label={t.remove}
        title={t.removeTitle}
        message={t.removeMessage}
        variant="ghost"
        work={async () => (await service()).deleteNote(owner, note.id)}
        problems={{}}
        ui={ui}
      />
    </span>
  );
}
