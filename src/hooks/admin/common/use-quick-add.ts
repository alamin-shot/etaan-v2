"use client";

import { NEW_COLOUR } from "@/constants/admin/lists";
import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { QUICK_ADD_LOADERS } from "@/lib/admin/form-loaders/quick-add";
import { saveNew } from "@/lib/admin/quick-add/save-new";
import type { QuickAddProps, QuickAddValues } from "@/types/admin/quick-add";

const EMPTY: QuickAddValues = {
  name: "",
  phone: "",
  swatch: NEW_COLOUR,
  parentId: "",
  sizeSet: "",
};

// Adds something a form needs, without leaving the form.
export const useQuickAdd = ({
  setup,
  productIds = [],
  onAdded,
}: QuickAddProps) =>
  useDialogForm<QuickAddValues, QuickAddProps["setup"]["t"]["errors"]>({
    loadSchema: QUICK_ADD_LOADERS[setup.kind],
    messages: setup.t.errors,
    values: EMPTY,
    problems: setup.t.problems,
    ui: setup.ui,
    save: async (values, key) => {
      const result = await saveNew(setup.kind, values, productIds, key);
      if (result.ok)
        onAdded({ value: result.data.id, label: result.data.name });
      return result;
    },
  });
