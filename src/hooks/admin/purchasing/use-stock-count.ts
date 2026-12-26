"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadCountFormSchema } from "@/lib/admin/form-loaders/purchasing";
import { fill } from "@/lib/text/fill";
import type { StockCountFormProps } from "@/types/components/pages/admin-stock-tools";
import type { CountFormValues } from "@/types/forms/admin-purchasing";

const service = () => import("@/services/admin/purchasing");

// Sends what was counted with the number the page showed, so an order in between is noticed. After a
// save the sheet is empty again.
export function useStockCount({ t, ui }: StockCountFormProps) {
  const action = useAdminAction({ problems: t.problems, ui });
  const [done, setDone] = useState<string | null>(null);
  const form = useForm<CountFormValues>({
    resolver: useLazyZodResolver(loadCountFormSchema, t.errors),
    defaultValues: { lines: [], note: "" },
  });
  const onSubmit = ({ lines, note }: CountFormValues) => {
    setDone(null);
    action.run(
      async (key) => {
        const body = {
          note,
          lines: lines.map(({ skuId, stock, qty }) => ({
            skuId,
            expected: stock,
            counted: Number(qty),
          })),
        };
        const result = await (await service()).saveStockCount(body, key);
        if (result.ok)
          setDone(fill(t.count.done, { count: result.data.corrected }));
        return result;
      },
      () => form.reset(),
    );
  };
  return { form, action, done, onSubmit };
}
