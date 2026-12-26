"use client";

import { useRouter } from "next/navigation";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadSupplierFormSchema } from "@/lib/admin/form-loaders/purchasing";
import { supplierHref } from "@/lib/admin/purchasing/purchasing-href";
import { toSupplierForm } from "@/lib/admin/purchasing/supplier-form";
import type { SupplierFormProps } from "@/types/components/pages/admin-suppliers";

const service = () => import("@/services/admin/purchasing");

// Creates a supplier (Idempotency-Key) and opens it, or saves the changes of one.
export function useSupplierForm({
  supplier,
  initial,
  t,
  ui,
}: SupplierFormProps) {
  const router = useRouter();
  return useAdminEditor({
    initial,
    version: supplier?.version ?? 1,
    loadSchema: loadSupplierFormSchema,
    messages: t.errors,
    save: async (values, { version, key }) => {
      const { createSupplier, updateSupplier } = await service();
      return supplier
        ? updateSupplier(supplier.id, { ...values, version })
        : createSupplier(values, key);
    },
    toForm: toSupplierForm,
    problems: t.problems,
    fields: { NAME_TAKEN: "name" },
    onSaved: supplier
      ? undefined
      : ({ id }) => router.replace(supplierHref(id)),
    ui,
  });
}
