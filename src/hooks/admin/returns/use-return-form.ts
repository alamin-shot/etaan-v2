"use client";

import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadReturnFormSchema } from "@/lib/admin/form-loaders/returns";
import {
  emptyReturnForm,
  toReturnCreate,
} from "@/lib/admin/returns/return-lines";
import { returnHref } from "@/lib/admin/returns/returns-href";
import type { ReturnFormProps } from "@/types/components/pages/admin-order-returns";
import type { ReturnFormValues } from "@/types/forms/admin-return";

const service = () => import("@/services/admin/returns");

// Open a case from an order; afterwards its own page shows. Sale items can't be ticked for a return.
export function useReturnForm({ order, lines, t, ui }: ReturnFormProps) {
  const router = useRouter();
  const action = useAdminAction({ problems: t.problems, ui });
  const form = useForm<ReturnFormValues>({
    resolver: useLazyZodResolver(loadReturnFormSchema, t.errors),
    defaultValues: emptyReturnForm(lines),
  });
  const kind = useWatch({ control: form.control, name: "kind" });
  return {
    form,
    action,
    kind,
    onSubmit: (values: ReturnFormValues) =>
      action.run(async (key) => {
        const api = await service();
        const body = toReturnCreate(order.id, values);
        const result = await api.createReturn(body, key);
        if (result.ok) router.push(returnHref(result.data.id));
        return result;
      }),
  };
}
