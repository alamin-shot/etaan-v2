"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { flashSaleHref } from "@/lib/admin/discounts/discounts-href";
import {
  toFlashSaleForm,
  toFlashSaleWrite,
} from "@/lib/admin/discounts/flash-sale-form";
import { loadFlashSaleFormSchema } from "@/lib/admin/form-loaders/discounts";
import type { FlashSaleFormProps } from "@/types/components/pages/admin-flash-sale";

const service = () => import("@/services/admin/flash-sales");
const schemas = () => import("@/validations/api/admin/flash-sale-schemas");

// Create or change a flash sale. `taken`: the products another sale already has at this time.
export function useFlashSaleForm({
  saved,
  initial,
  t,
  ui,
}: FlashSaleFormProps) {
  const router = useRouter();
  const [taken, setTaken] = useState<string[]>([]);
  const editor = useAdminEditor({
    initial,
    version: saved?.version ?? 1,
    loadSchema: loadFlashSaleFormSchema,
    messages: t.errors,
    save: async (values, { version, key }) => {
      const api = await service();
      const body = toFlashSaleWrite(values);
      const result = await (saved
        ? api.updateFlashSale(saved.id, { ...body, version })
        : api.createFlashSale(body, key));
      const { overlapMetaSchema } = await schemas();
      const meta = overlapMetaSchema.safeParse(!result.ok && result.error.meta);
      setTaken(meta.success ? meta.data.productIds : []);
      return result;
    },
    toForm: (sale) => toFlashSaleForm(sale, Boolean(initial.banner)),
    problems: t.problems,
    onSaved: saved ? undefined : ({ id }) => router.replace(flashSaleHref(id)),
    ui,
  });
  return { editor, taken };
}
