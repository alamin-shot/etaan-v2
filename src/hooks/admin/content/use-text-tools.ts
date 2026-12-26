"use client";

import { useEditorState } from "@tiptap/react";
import type { Editor } from "@tiptap/react";

import type { TextToolState } from "@/types/hooks/admin-content";

// The toolbar: what is on at the cursor, and what each button does.
export function useTextTools(editor: Editor): TextToolState[] {
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      heading2: e.isActive("heading", { level: 2 }),
      heading3: e.isActive("heading", { level: 3 }),
      bold: e.isActive("bold"),
      bullets: e.isActive("bulletList"),
      numbers: e.isActive("orderedList"),
      undo: e.can().undo(),
      redo: e.can().redo(),
    }),
  });
  const chain = () => editor.chain().focus();
  const { heading2, heading3, bullets, numbers } = state;
  const tool = (
    id: TextToolState["id"],
    on: boolean,
    run: () => void,
    disabled = false,
  ) => ({ id, on, run, disabled });
  return [
    tool("paragraph", !(heading2 || heading3 || bullets || numbers), () =>
      chain().clearNodes().run(),
    ),
    tool("heading2", heading2, () => chain().toggleHeading({ level: 2 }).run()),
    tool("heading3", heading3, () => chain().toggleHeading({ level: 3 }).run()),
    tool("bold", state.bold, () => chain().toggleBold().run()),
    tool("bullets", bullets, () => chain().toggleBulletList().run()),
    tool("numbers", numbers, () => chain().toggleOrderedList().run()),
    tool("undo", false, () => chain().undo().run(), !state.undo),
    tool("redo", false, () => chain().redo().run(), !state.redo),
  ];
}
