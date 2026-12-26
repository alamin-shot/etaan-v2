"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";

import { useStockSave } from "@/hooks/admin/products/use-stock-save";
import {
  productEditorHref,
  toEditable,
  toFormValues,
} from "@/lib/admin/products/editor-values";
import { emptyProductForm } from "@/lib/admin/products/empty-product-form";
import { saveWithAddress } from "@/lib/admin/save-with-address";
import { isSaveNext } from "@/lib/dom/is-save-next";
import type { EditorPermissions } from "@/types/components/pages/admin-product-editor";
import type {
  ProductEditorText,
  ProductFormValues,
} from "@/types/forms/admin-product";
import type { ProductSaveState } from "@/types/hooks/admin-product-editor";

const service = () => import("@/services/admin/products");

// Create or save (D-262). Changed stock goes first, on its own (inventory.edit, L2); then the
// product, if staff may edit it and changed more than stock. A save sends the version it started
// from: someone else's newer save → the stale message and "Reload" (D-257 Q7).
export function useProductSave(
  form: UseFormReturn<ProductFormValues>,
  productId: string | null,
  startVersion: number,
  can: EditorPermissions,
  t: ProductEditorText,
  showBasics: () => void,
): ProductSaveState {
  const router = useRouter();
  const [version, setVersion] = useState(startVersion);
  const [notice, setNotice] = useState<string | null>(null);
  const [stale, setStale] = useState(false);
  const stock = useStockSave(form, t);
  const done = () => {
    setNotice(t.saved);
    router.refresh();
  };
  return {
    notice,
    stale: stale ? t.errors.stale : stock.stale ? t.errors.stockChanged : null,
    reload: () => window.location.reload(),
    onSubmit: async (values, event) => {
      setNotice(null);
      const saved =
        productId && can.stock
          ? await stock.save(productId, values)
          : { ok: true as const, stock: null };
      if (!saved.ok) return;
      const fields = Object.keys(form.formState.dirtyFields);
      if (productId && !(can.edit && fields.some((f) => f !== "stock"))) {
        form.reset({ ...values, stock: saved.stock ?? values.stock });
        return done();
      }
      const api = await service();
      const body = toEditable(values, can);
      const result = productId
        ? await api.updateProduct(productId, { ...body, version })
        : await saveWithAddress(values.name, (slug) =>
            api.createProduct({ ...body, slug }),
          );
      if (!result.ok) {
        if (result.error.code === "VERSION_CONFLICT") return setStale(true);
        return form.setError("root", { message: t.errors.failed });
      }
      if (isSaveNext(event)) {
        form.reset(emptyProductForm());
        setNotice(t.savedNext);
        return showBasics();
      }
      form.reset(toFormValues(result.data));
      if (!productId) return router.replace(productEditorHref(result.data.id));
      setVersion(result.data.version);
      done();
    },
  };
}
