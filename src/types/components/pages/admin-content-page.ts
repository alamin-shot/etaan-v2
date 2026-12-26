import type { Editor } from "@tiptap/react";
import type { AdminContentPage } from "@/types/api/admin/content";
import type { ContentText } from "@/types/forms/admin-content";
import type { LinkPanelState } from "@/types/hooks/admin-content";
import type { EditorProps } from "@/types/components/pages/admin-content";

export type ContentPageParams = { params: Promise<{ page: string }> };
export type SizeGuideParams = { params: Promise<{ id: string }> };

export type PageFormProps = EditorProps & {
  saved: AdminContentPage;
  /** Show questions and answers. */
  withFaq: boolean;
  /** Something to know before typing (legal pages). */
  info: string | null;
};

export type FaqFieldsProps = { t: ContentText };

export type TextEditorProps = {
  label: string;
  canEdit: boolean;
  t: ContentText["editor"];
};

export type TextToolbarProps = {
  editor: Editor;
  t: ContentText["editor"];
};

export type LinkPanelProps = {
  panel: LinkPanelState;
  t: ContentText["editor"];
};
