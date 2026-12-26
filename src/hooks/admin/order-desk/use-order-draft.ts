"use client";

import { useEffect, useState } from "react";
import type { UseFormReturn } from "react-hook-form";

import { useDebouncedCallback } from "@/hooks/common/use-debounced-callback";
import { useOrderDraftStore } from "@/hooks/store/use-order-draft-store";
import {
  selectForgetOrderDraft,
  selectKeepOrderDraft,
} from "@/store/admin/order-draft/order-draft-selectors";
import { orderDraftStore } from "@/store/admin/order-draft/order-draft-store";
import type { OrderNewValues } from "@/types/forms/admin-order-desk";
import type { OrderNewState } from "@/types/hooks/admin-order-desk";
import type { OrderDraft } from "@/types/store/order-draft";

const SAVE_DELAY_MS = 600;

// Items, source and discount of an unsaved order stay in this tab, so a reload or an expired session
// loses little. The customer is never kept.
export function useOrderDraft(
  form: UseFormReturn<OrderNewValues>,
): OrderNewState["draft"] {
  const keep = useOrderDraftStore(selectKeepOrderDraft);
  const forgetDraft = useOrderDraftStore(selectForgetOrderDraft);
  const [offered, setOffered] = useState<OrderDraft | null>(null);
  const save = useDebouncedCallback(() => {
    const { lines, kind, percent, amount, reason, source } = form.getValues();
    if (lines.length) keep({ lines, kind, percent, amount, reason, source });
  }, SAVE_DELAY_MS);
  useEffect(() => {
    const { persist } = orderDraftStore;
    const stop = persist.onFinishHydration(({ draft }) => setOffered(draft));
    void persist.rehydrate();
    return stop;
  }, []);
  useEffect(
    () => form.subscribe({ formState: { values: true }, callback: save }),
    [form, save],
  );
  return {
    found: offered !== null,
    forget: () => {
      setOffered(null);
      forgetDraft();
    },
    restore: () => {
      if (offered)
        form.reset(
          { ...form.getValues(), ...offered, total: null },
          { keepDefaultValues: true },
        );
      setOffered(null);
    },
  };
}
