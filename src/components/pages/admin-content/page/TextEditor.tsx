"use client";

import { EditorContent } from "@tiptap/react";

import { TextToolbar } from "./TextToolbar";
import { FormAlert } from "@/components/shared/form";
import { useTextEditor } from "@/hooks/admin/content/use-text-editor";
import type { TextEditorProps } from "@/types/components/pages/admin-content-page";

// The text of a page with headings, lists, bold and links.
export function TextEditor({ label, canEdit, t }: TextEditorProps) {
  const { editor, error } = useTextEditor(label, canEdit);
  if (!editor) return null;
  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-control border border-border-strong bg-bg focus-within:border-fg">
        {canEdit ? <TextToolbar editor={editor} t={t} /> : null}
        <EditorContent editor={editor} />
      </div>
      {error ? <FormAlert tone="error">{error}</FormAlert> : null}
    </div>
  );
}
