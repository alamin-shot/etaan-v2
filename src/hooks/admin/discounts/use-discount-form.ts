"use client";

import { useRouter } from "next/navigation";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import {
  promoFields,
  toDiscountForm,
  toDiscountWrite,
} from "@/lib/admin/discounts/discount-form";
import { discountHref } from "@/lib/admin/discounts/discounts-href";
import { loadDiscountFormSchema } from "@/lib/admin/form-loaders/discounts";
import type { DiscountFormProps } from "@/types/components/pages/admin-discount";

const service = () => import("@/services/admin/discounts");

// Create or change a code; a new one moves on to its own page.
export function useDiscountForm({ saved, initial, t, ui }: DiscountFormProps) {
  const router = useRouter();
  const categories = initial.scope?.categories.map(({ id }) => id) ?? null;
  return useAdminEditor({
    initial,
    version: saved?.version ?? 1,
    loadSchema: loadDiscountFormSchema,
    messages: t.errors,
    save: async (values, { version, key }) => {
      const api = await service();
      const body = toDiscountWrite(values);
      return saved
        ? api.updateDiscount(saved.id, { ...body, version })
        : api.createDiscount(body, key);
    },
    toForm: (code) => ({
      ...toDiscountForm(code),
      ...promoFields(code, categories),
    }),
    problems: t.problems,
    fields: { CODE_TAKEN: "code" },
    onSaved: saved ? undefined : ({ id }) => router.replace(discountHref(id)),
    ui,
  });
}
