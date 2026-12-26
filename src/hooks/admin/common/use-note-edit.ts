"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadNoteSchema } from "@/lib/admin/form-loaders/note";
import type { NoteActionsProps } from "@/types/components/shared/admin-panel";

const service = () => import("@/services/admin/notes");

// "Edit" at one's own note.
export const useNoteEdit = ({ owner, note, t, ui }: NoteActionsProps) =>
  useDialogForm({
    loadSchema: loadNoteSchema,
    messages: t.error,
    values: { text: note.text },
    problems: {},
    ui,
    save: async ({ text }) =>
      (await service()).updateNote(owner, note.id, text),
  });
