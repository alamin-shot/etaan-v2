import type { AdminUiText } from "@/types/components/shared/admin-editor";

// Only the shared texts a form needs go to the browser, not the whole admin dictionary.
export const uiText = ({
  editor,
  saveBar,
  confirm,
}: AdminUiText): AdminUiText => ({ editor, saveBar, confirm });
