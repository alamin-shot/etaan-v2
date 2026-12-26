"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { EDITOR_SECTIONS_ID } from "@/constants/admin/products";
import { editorGaps } from "@/lib/admin/products/editor-gaps";
import { tabOfField } from "@/lib/admin/products/tab-of-field";
import type { ProductFormValues } from "@/types/forms/admin-product";
import type { EditorTabState } from "@/types/hooks/admin-product-editor";
import type { EditorGuideState } from "@/types/hooks/admin-product-guide";

const show = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ block: "center" });

// The guide of the product form (D-330): what is still empty, on which tab, and the way there. It
// only renders again when something gets filled in or emptied, not on every key.
export function useEditorGuide(
  tab: EditorTabState,
  stockEditable: boolean,
): EditorGuideState {
  const { control, setFocus } = useFormContext<ProductFormValues>();
  const gaps = useWatch({
    control,
    compute: (values: ProductFormValues) => editorGaps(values, stockEditable),
  });
  return {
    gaps,
    leftOn: (id) =>
      [...gaps.save, ...gaps.shop].filter((one) => tabOfField(one) === id)
        .length,
    jump: (field) => {
      tab.setTab(tabOfField(field));
      // The tab's fields can only be reached once it shows.
      requestAnimationFrame(() => {
        show(`editor-${field}`);
        setFocus(field);
      });
    },
    go: (id) => {
      tab.setTab(id);
      document
        .getElementById(EDITOR_SECTIONS_ID)
        ?.scrollIntoView({ block: "start" });
    },
  };
}
