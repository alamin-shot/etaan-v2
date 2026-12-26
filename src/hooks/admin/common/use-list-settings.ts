"use client";

import { DEFAULT_LIST_SIZE, LIST_SIZES } from "@/constants/admin/list-tools";
import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadListSettingsSchema } from "@/lib/admin/form-loaders/list-tools";
import { storeListPrefs } from "@/lib/admin/list/store-list-prefs";
import type { ListSettingsProps } from "@/types/components/shared/admin-items";
import type { ListSettingsValues } from "@/types/forms/admin-list-tools";

// Which columns show and how many rows a page has; the next page view already has it.
export function useListSettings({
  list,
  prefs,
  columns,
  ui,
}: ListSettingsProps) {
  const values: ListSettingsValues = {
    size: String(prefs.size),
    columns: columns.map(({ id }) => ({
      id,
      shown: !prefs.hidden.includes(id),
    })),
  };
  return useDialogForm({
    loadSchema: loadListSettingsSchema,
    messages: null,
    values,
    problems: {},
    ui,
    save: async (chosen) => {
      storeListPrefs(list, {
        size:
          LIST_SIZES.find((size) => String(size) === chosen.size) ??
          DEFAULT_LIST_SIZE,
        hidden: chosen.columns
          .filter(({ shown }) => !shown)
          .map(({ id }) => id),
      });
      return { ok: true, data: undefined, meta: undefined };
    },
  });
}
