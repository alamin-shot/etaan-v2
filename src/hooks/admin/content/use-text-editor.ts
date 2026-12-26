"use client";

import { useEditor } from "@tiptap/react";
import { useEffect, useRef } from "react";
import { useController } from "react-hook-form";

import { blocksToDoc } from "@/lib/admin/content/blocks-to-doc";
import { docToBlocks } from "@/lib/admin/content/doc-to-blocks";
import { TEXT_EXTENSIONS } from "@/lib/admin/content/text-extensions";
import type { ContentBlock } from "@/types/api/content";
import type { PageFormValues } from "@/types/forms/admin-content";
import type { TextEditorState } from "@/types/hooks/admin-content";

// By content: the form hands back copies of what it was given.
const same = (a: ContentBlock[], b: ContentBlock[]) =>
  JSON.stringify(a) === JSON.stringify(b);

// The page's text: typed in Tiptap, kept in the form as blocks (never HTML). When the form changes
// from outside (saved, discarded, a draft brought back), the editor shows that.
export function useTextEditor(
  label: string,
  editable: boolean,
): TextEditorState {
  const { field, fieldState } = useController<PageFormValues, "blocks">({
    name: "blocks",
  });
  const shown = useRef(field.value);
  const editor = useEditor({
    extensions: TEXT_EXTENSIONS,
    content: blocksToDoc(field.value),
    editable,
    immediatelyRender: false,
    // Its styles are in styles/admin-text.css: a <style> tag of its own would break the CSP.
    injectCSS: false,
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": label,
        class: "admin-text",
      },
    },
    onUpdate: ({ editor: current }) => {
      shown.current = docToBlocks(current.getJSON());
      field.onChange(shown.current);
    },
  });
  useEffect(() => {
    if (!editor || same(shown.current, field.value)) return;
    shown.current = field.value;
    editor.commands.setContent(blocksToDoc(field.value), { emitUpdate: false });
  }, [editor, field.value]);
  return { editor, error: fieldState.error?.message };
}
