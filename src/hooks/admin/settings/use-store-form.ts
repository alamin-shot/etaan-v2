"use client";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadStoreFormSchema } from "@/lib/admin/form-loaders/settings";
import { toStoreForm, toStoreWrite } from "@/lib/admin/settings/store-form";
import type { StoreFormProps } from "@/types/components/pages/admin-settings";

const service = () => import("@/services/admin/settings");

// The shop's details. The answer holds all settings; this form follows its own part.
export function useStoreForm({ store, brand, t, ui }: StoreFormProps) {
  const withBrand = brand !== null;
  return useAdminEditor({
    initial: toStoreForm(store, withBrand),
    version: store.version,
    loadSchema: loadStoreFormSchema,
    messages: t.errors,
    save: async (values, meta) => {
      const body = toStoreWrite(values, meta.version);
      const result = await (await service()).saveStore(body);
      return result.ok ? { ...result, data: result.data.store } : result;
    },
    toForm: (saved) => toStoreForm(saved, withBrand),
    problems: {},
    ui,
  });
}
