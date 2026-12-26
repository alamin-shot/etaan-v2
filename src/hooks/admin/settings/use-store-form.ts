"use client";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadStoreFormSchema } from "@/lib/admin/form-loaders/settings";
import type { StoreFormProps } from "@/types/components/pages/admin-settings";

const service = () => import("@/services/admin/settings");

// The shop's details. The answer holds all settings; this form follows its own part.
export function useStoreForm({ store, t, ui }: StoreFormProps) {
  const { version, ...initial } = store;
  return useAdminEditor({
    initial,
    version,
    loadSchema: loadStoreFormSchema,
    messages: t.errors,
    save: async (values, meta) => {
      const body = { ...values, version: meta.version };
      const result = await (await service()).saveStore(body);
      return result.ok ? { ...result, data: result.data.store } : result;
    },
    toForm: ({ name, phone, email, address, openingHours, social }) => ({
      name,
      phone,
      email,
      address,
      openingHours,
      social,
    }),
    problems: {},
    ui,
  });
}
