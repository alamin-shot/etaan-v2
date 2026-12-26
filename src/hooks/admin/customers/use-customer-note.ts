"use client";

import { CUSTOMER_LIMITS } from "@/constants/admin/customers";
import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useTextForm } from "@/hooks/admin/common/use-text-form";
import type { CustomerActionProps } from "@/types/components/pages/admin-customer";
import type { TextFormValues } from "@/types/forms/admin-text";

const service = () => import("@/services/admin/customers");

// "Add a note"; the field empties once it is saved.
export function useCustomerNote({ customer, t, ui }: CustomerActionProps) {
  const action = useAdminAction({ problems: {}, ui });
  const form = useTextForm({
    max: CUSTOMER_LIMITS.note,
    message: t.errors.text,
  });
  return {
    form,
    action,
    onSubmit: (values: TextFormValues) =>
      action.run(
        async () => (await service()).addCustomerNote(customer.id, values),
        () => form.reset(),
      ),
  };
}
