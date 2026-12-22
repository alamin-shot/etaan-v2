"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import type { CategoriesText } from "@/types/forms/admin-category";
import type { CategoryRowState } from "@/types/hooks/admin-categories";

const service = () => import("@/services/admin/categories");

// One row of the categories list (L3): move within its group, delete after a confirm.
export function useCategoryRow(
  id: string,
  t: CategoriesText,
): CategoryRowState {
  const router = useRouter();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteAsked, setDeleteAsked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [moving, startMove] = useTransition();
  const [deleting, startDelete] = useTransition();
  return {
    error,
    moving,
    deleting,
    deleteOpen,
    deleteAsked,
    askDelete: () => {
      setDeleteAsked(true);
      setDeleteOpen(true);
    },
    cancelDelete: () => setDeleteOpen(false),
    move: (direction) =>
      startMove(async () => {
        const result = await (await service()).moveCategory({ id, direction });
        if (!result.ok) return setError(t.errors.failed);
        router.refresh();
      }),
    confirmDelete: () =>
      startDelete(async () => {
        const result = await (await service()).deleteCategory(id);
        setDeleteOpen(false);
        if (!result.ok) {
          return setError(
            result.error.code === "NOT_EMPTY"
              ? t.errors.notEmpty
              : t.errors.failed,
          );
        }
        router.refresh();
      }),
  };
}
