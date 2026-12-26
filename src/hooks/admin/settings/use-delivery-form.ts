"use client";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadDeliveryFormSchema } from "@/lib/admin/form-loaders/settings";
import {
  toDeliveryForm,
  toDeliveryWrite,
} from "@/lib/admin/settings/delivery-form";
import type { DeliveryFormProps } from "@/types/components/pages/admin-settings";

const service = () => import("@/services/admin/settings");

// Delivery fees, days and limits. Customers see a new fee on their next checkout step.
export function useDeliveryForm({ delivery, t, ui }: DeliveryFormProps) {
  return useAdminEditor({
    initial: toDeliveryForm(delivery),
    version: delivery.version,
    loadSchema: loadDeliveryFormSchema,
    messages: t.errors,
    save: async (values, { version }) => {
      const body = toDeliveryWrite(values, version);
      const result = await (await service()).saveDelivery(body);
      return result.ok ? { ...result, data: result.data.delivery } : result;
    },
    toForm: toDeliveryForm,
    problems: {},
    ui,
  });
}
