"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { tagsText, toTags } from "@/lib/admin/customers/tags";
import { loadCustomerEditSchema } from "@/lib/admin/form-loaders/customers";
import type { CustomerEditProps } from "@/types/components/pages/admin-customer";

const service = () => import("@/services/admin/customers");

export function useCustomerEdit({ customer, t, ui }: CustomerEditProps) {
  const { id, version, name, email, tags } = customer;
  return useDialogForm({
    loadSchema: loadCustomerEditSchema,
    messages: t.errors,
    values: { name, email: email ?? "", tags: tagsText(tags) },
    problems: {},
    ui,
    save: async (values) =>
      (await service()).updateCustomer(id, {
        name: values.name,
        email: values.email || null,
        tags: toTags(values.tags),
        version,
      }),
  });
}
