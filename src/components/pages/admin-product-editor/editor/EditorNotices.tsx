import { EditorDraft } from "@/components/shared/admin/editor/EditorDraft";
import { FormAlert } from "@/components/shared/form";
import type { EditorNoticesProps } from "@/types/components/pages/admin-product-editor-parts";

// Above the tabs: that this role may only look, or typing from before a reload (never the stock:
// orders may have changed it since).
export function EditorNotices({
  productId,
  version,
  readOnly,
  stockEditable,
  t,
}: EditorNoticesProps) {
  const e = t.productEditor;
  if (readOnly)
    return (
      <FormAlert tone="info">
        {stockEditable ? e.stockOnly : e.readOnly}
      </FormAlert>
    );
  return (
    <EditorDraft
      name={`product-${productId ?? "new"}`}
      version={version}
      leaveOut="stock"
      t={t.editor.draft}
    />
  );
}
