"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";

import {
  productEditorHref,
  toEditable,
  toFormValues,
} from "@/lib/admin/products/editor-values";
import type {
  ProductEditorText,
  ProductFormValues,
} from "@/types/forms/admin-product";
import type { ProductSaveState } from "@/types/hooks/admin-product-editor";

const service = () => import("@/services/admin/products");

// Create or save (D-262). A save sends the version it started from: someone else's newer save
// → the stale message and "Reload" (D-257 Q7). A taken address → the slug field's error.
export function useProductSave(
  form: UseFormReturn<ProductFormValues>,
  productId: string | null,
  startVersion: number,
  t: ProductEditorText,
  showBasics: () => void,
): ProductSaveState {
  const router = useRouter();
  const [version, setVersion] = useState(startVersion);
  const [notice, setNotice] = useState<string | null>(null);
  const [stale, setStale] = useState(false);
  return {
    notice,
    stale,
    reload: () => window.location.reload(),
    onSubmit: async (values) => {
      setNotice(null);
      const api = await service();
      const body = toEditable(values);
      const result = productId
        ? await api.updateProduct(productId, { ...body, version })
        : await api.createProduct(body);
      if (!result.ok) {
        if (result.error.code === "VERSION_CONFLICT") return setStale(true);
        if (result.error.code === "SLUG_TAKEN") {
          showBasics();
          return form.setError(
            "slug",
            { message: t.errors.slugTaken },
            { shouldFocus: true },
          );
        }
        return form.setError("root", { message: t.errors.failed });
      }
      form.reset(toFormValues(result.data));
      if (!productId) return router.replace(productEditorHref(result.data.id));
      setVersion(result.data.version);
      setNotice(t.saved);
      router.refresh();
    },
  };
}
