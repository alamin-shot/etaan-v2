"use client";

import { useRouter } from "next/navigation";
import { useWatch } from "react-hook-form";

import { useOrderDraft } from "./use-order-draft";
import { useOrderDraftStore } from "@/hooks/store/use-order-draft-store";
import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadOrderNewSchema } from "@/lib/admin/form-loaders/order-desk";
import {
  emptyOrderNew,
  toOrderCreate,
} from "@/lib/admin/orders/order-new-form";
import { orderHref } from "@/lib/admin/orders/orders-href";
import { districtOptions } from "@/lib/geo/region-options";
import { selectForgetOrderDraft } from "@/store/admin/order-draft/order-draft-selectors";
import type { OrderNewFormProps } from "@/types/components/pages/admin-order-desk";
import type { OrderNewState } from "@/types/hooks/admin-order-desk";

const service = () => import("@/services/admin/order-desk");

// A new order by staff: saved once (Idempotency-Key), then its own page opens.
export function useOrderNew({
  initial,
  checkoutId,
  rules,
  t,
  ui,
}: OrderNewFormProps): OrderNewState {
  const router = useRouter();
  const forgetDraft = useOrderDraftStore(selectForgetOrderDraft);
  const editor = useAdminEditor({
    initial,
    version: 1,
    loadSchema: loadOrderNewSchema,
    messages: rules,
    save: async (values, { key }) =>
      (await service()).createOrder(toOrderCreate(values, checkoutId), key),
    toForm: () => emptyOrderNew(),
    problems: t.problems,
    onSaved: ({ id }) => {
      forgetDraft();
      router.replace(orderHref(id));
    },
    ui,
  });
  const draft = useOrderDraft(editor.form);
  const division = useWatch({
    control: editor.form.control,
    name: "divisionCode",
  });
  return { editor, draft, districts: districtOptions(division) };
}
