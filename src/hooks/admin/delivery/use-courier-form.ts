"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import {
  toCourierForm,
  toCourierWrite,
} from "@/lib/admin/delivery/courier-form";
import { loadCourierFormSchema } from "@/lib/admin/form-loaders/delivery";
import type { CourierFormProps } from "@/types/components/pages/admin-delivery";

const service = () => import("@/services/admin/delivery");

// Adds a courier (Idempotency-Key) or changes one (its version).
export function useCourierForm({ courier, t, ui }: CourierFormProps) {
  return useDialogForm({
    loadSchema: loadCourierFormSchema,
    messages: t.errors,
    values: toCourierForm(courier),
    problems: t.problems,
    ui,
    save: async (values, key) => {
      const data = toCourierWrite(values);
      const { createCourier, updateCourier } = await service();
      return courier
        ? updateCourier(courier.id, { ...data, version: courier.version })
        : createCourier(data, key);
    },
  });
}
