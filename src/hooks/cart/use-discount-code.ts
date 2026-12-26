"use client";

import { useForm } from "react-hook-form";

import { useCartActions } from "./use-cart-actions";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { discountProblem } from "@/lib/cart/discount-problem";
import { applyDiscount, removeDiscount } from "@/services/cart/discount";
import type { CartLabels } from "@/types/components/features/cart";
import type { DiscountCodeValues } from "@/types/forms/discount-code";

const loadSchema = async (required: string) =>
  (
    await import("@/validations/cart/discount-form-schema")
  ).createDiscountCodeSchema(required);

// The bag's discount code: the server answers with the whole bag, or says why not.
export function useDiscountCode(t: CartLabels) {
  const { setCart } = useCartActions();
  const form = useForm<DiscountCodeValues>({
    resolver: useLazyZodResolver(loadSchema, t.codeEmpty),
    defaultValues: { code: "" },
  });
  const removal = useForm();
  return {
    form,
    removal,
    onSubmit: async ({ code }: DiscountCodeValues) => {
      const result = await applyDiscount(code);
      if (!result.ok) {
        const message = discountProblem(result.error, t);
        return form.setError("code", { message }, { shouldFocus: true });
      }
      form.reset();
      setCart(result.data);
    },
    onRemove: async () => {
      const result = await removeDiscount();
      if (result.ok) setCart(result.data);
      else removal.setError("root", { message: t.failed });
    },
  };
}
