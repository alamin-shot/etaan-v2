"use client";

import { DraftNotice } from "@/components/shared/admin/DraftNotice";
import { useEditorDraft } from "@/hooks/admin/common/use-editor-draft";
import type { EditorDraftProps } from "@/types/components/shared/admin-editor";

// Inside an editor's form: keeps unsaved typing and offers it again after a reload.
export function EditorDraft(props: EditorDraftProps) {
  const { found, restore, forget } = useEditorDraft(props);
  if (!found) return null;
  return <DraftNotice onRestore={restore} onDiscard={forget} t={props.t} />;
}
