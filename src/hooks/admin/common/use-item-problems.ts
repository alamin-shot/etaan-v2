"use client";

import { useEffect } from "react";

import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import {
  selectItemProblems,
  selectSetItemProblems,
} from "@/store/admin/ui/admin-ui-selectors";
import type { ItemProblemsState } from "@/types/hooks/admin-items";

// What could not be done with rows; gone when the list is left.
export function useItemProblems(): ItemProblemsState {
  const problems = useAdminUiStore(selectItemProblems);
  const setProblems = useAdminUiStore(selectSetItemProblems);
  useEffect(() => () => setProblems(null), [setProblems]);
  return { problems, close: () => setProblems(null) };
}
