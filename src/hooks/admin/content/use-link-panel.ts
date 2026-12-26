"use client";

import { useEditorState } from "@tiptap/react";
import type { Editor } from "@tiptap/react";
import { useState } from "react";

import { SAFE_HREF } from "@/constants/admin/content";
import type { LinkPanelState } from "@/types/hooks/admin-content";

// Give the selected words a link, change the one at the cursor, or take it away.
export function useLinkPanel(editor: Editor): LinkPanelState {
  const [open, setOpen] = useState(false);
  const [href, setHref] = useState("");
  const [bad, setBad] = useState(false);
  const { current, selected } = useEditorState({
    editor,
    selector: ({ editor: e }) => {
      const at: unknown = e.getAttributes("link").href;
      return {
        current: typeof at === "string" ? at : "",
        selected: !e.state.selection.empty,
      };
    },
  });
  const link = () => editor.chain().focus().extendMarkRange("link");
  return {
    open,
    href,
    bad,
    hasLink: current !== "",
    canOpen: current !== "" || selected,
    toggle: () => {
      setHref(current);
      setBad(false);
      setOpen((value) => !value);
    },
    setHref,
    apply: () => {
      const next = href.trim();
      if (!SAFE_HREF.test(next)) return setBad(true);
      link().setLink({ href: next }).run();
      setOpen(false);
    },
    remove: () => {
      link().unsetLink().run();
      setOpen(false);
    },
  };
}
