"use client";

import { useRouter } from "next/navigation";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadPurchaseFormSchema } from "@/lib/admin/form-loaders/purchasing";
import {
  toPurchaseForm,
  toPurchaseWrite,
} from "@/lib/admin/purchasing/purchase-form";
import { purchaseHref } from "@/lib/admin/purchasing/purchasing-href";
import type { PurchaseFormProps } from "@/types/components/pages/admin-purchases";

const service = () => import("@/services/admin/purchasing");

// Creates a purchase (Idempotency-Key) and opens it, or saves the changes of one.
export function usePurchaseForm({
  purchase,
  initial,
  t,
  ui,
}: PurchaseFormProps) {
  const router = useRouter();
  return useAdminEditor({
    initial,
    version: purchase?.version ?? 1,
    loadSchema: loadPurchaseFormSchema,
    messages: t.errors,
    save: async (values, { version, key }) => {
      const data = toPurchaseWrite(values);
      const { createPurchase, updatePurchase } = await service();
      return purchase
        ? updatePurchase(purchase.id, { ...data, version })
        : createPurchase(data, key);
    },
    toForm: toPurchaseForm,
    problems: t.problems,
    onSaved: purchase
      ? undefined
      : ({ id }) => router.replace(purchaseHref(id)),
    ui,
  });
}
