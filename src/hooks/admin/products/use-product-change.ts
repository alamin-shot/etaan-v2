"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { UNDO_SECONDS } from "@/constants/admin/items";
import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useChangeBack } from "@/hooks/admin/products/use-change-back";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { loadProductChangeSchema } from "@/lib/admin/form-loaders/product-changes";
import {
  EMPTY_CHANGE,
  toProductChange,
} from "@/lib/admin/products/product-change";
import { fill } from "@/lib/text/fill";
import { selectPushToast } from "@/store/ui/ui-selectors";
import type {
  ChangePreview,
  ProductChange,
} from "@/types/admin/product-changes";
import type { ProductChangeValues } from "@/types/forms/admin-product-changes";
import type {
  ProductChangeInput,
  ProductChangeState,
} from "@/types/hooks/admin-product-changes";

const service = () => import("@/services/admin/product-changes");

// One change for all ticked products (plan 26 D): first the backend says what it would do, then
// exactly that is saved. The message offers "Change back".
export function useProductChange({
  ids,
  onSaved,
  t,
  ui,
}: ProductChangeInput): ProductChangeState {
  const action = useAdminAction({ problems: t.problems, ui });
  const { changeBack } = useChangeBack(t, ui.editor.failed);
  const pushToast = useUiStore(selectPushToast);
  const [preview, setPreview] = useState<ChangePreview | null>(null);
  const form = useForm<ProductChangeValues>({
    resolver: useLazyZodResolver(loadProductChangeSchema, t.errors),
    defaultValues: EMPTY_CHANGE,
  });
  const [kind, unit] = useWatch({
    control: form.control,
    name: ["kind", "unit"],
  });

  const ask = async (change: ProductChange) => {
    const { previewChange } = await service();
    const result = await previewChange({ ids: [...ids], change });
    if (result.ok) setPreview(result.data);
    return result;
  };

  return {
    form,
    kind,
    unit,
    action,
    preview,
    show: (values) => {
      const change = toProductChange(values);
      if (change) action.run(() => ask(change), undefined, false);
    },
    back: () => {
      action.clear();
      setPreview(null);
    },
    onCollection: ({ label: name }) => {
      pushToast(fill(t.collectionMade, { name }), { seconds: UNDO_SECONDS });
      onSaved();
    },
    save: () => {
      const values = form.getValues();
      const change = toProductChange(values);
      if (!preview || !change) return;
      action.run(async (key) => {
        const { check } = preview;
        const { reason } = values;
        const body = { ids: [...ids], change, reason, check };
        const result = await (await service()).changeProducts(body, key);
        if (!result.ok) {
          if (result.error.code === "CHANGED") await ask(change);
          return result;
        }
        const { id, updated } = result.data;
        pushToast(fill(t.done, { count: String(updated.length) }), {
          action: { label: t.goBack, onClick: () => changeBack(id) },
          seconds: UNDO_SECONDS,
        });
        onSaved();
        return result;
      });
    },
  };
}
