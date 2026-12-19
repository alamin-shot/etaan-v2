"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { productEditorHref } from "@/lib/admin/products/editor-values";
import type { ProductEditorText } from "@/types/forms/admin-product";
import type { ProductActionsState } from "@/types/hooks/admin-product-editor";

const service = () => import("@/services/admin/products");

// Duplicate (→ the copy's editor) and delete (never-published drafts only, after a confirm).
export function useProductActions(
  productId: string | null,
  t: ProductEditorText,
): ProductActionsState {
  const router = useRouter();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [duplicating, startDuplicate] = useTransition();
  const [deleting, startDelete] = useTransition();
  return {
    error,
    duplicating,
    deleting,
    deleteOpen,
    askDelete: () => setDeleteOpen(true),
    cancelDelete: () => setDeleteOpen(false),
    duplicate: () =>
      startDuplicate(async () => {
        if (!productId) return;
        const result = await (await service()).duplicateProduct(productId);
        if (!result.ok) return setError(t.errors.failed);
        router.push(productEditorHref(result.data.id));
      }),
    confirmDelete: () =>
      startDelete(async () => {
        if (!productId) return;
        const result = await (await service()).deleteProduct(productId);
        setDeleteOpen(false);
        if (!result.ok) {
          return setError(
            result.error.code === "NOT_DELETABLE"
              ? t.errors.notDeletable
              : t.errors.failed,
          );
        }
        router.replace("/admin/products");
      }),
  };
}
