import type { ReactNode } from "react";

import type { ProductEditorProps } from "@/types/components/pages/admin-product-editor";
import type { ProductEditorState } from "@/types/hooks/admin-product-editor";

export type EditorNoticesProps = Pick<
  ProductEditorProps,
  "productId" | "version" | "t"
> & { readOnly: boolean; stockEditable: boolean };

export type EditorTabsProps = {
  tab: ProductEditorState["tab"];
  tabs: ProductEditorProps["tabs"];
  readOnly: boolean;
  isNew: boolean;
  stockEditable: boolean;
  panels: Record<ProductEditorProps["tabs"][number], ReactNode>;
  t: ProductEditorProps["t"]["productEditor"];
};
