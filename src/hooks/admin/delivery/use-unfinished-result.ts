"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadUnfinishedFormSchema } from "@/lib/admin/form-loaders/delivery";
import type { UnfinishedResultProps } from "@/types/components/pages/admin-delivery";
import type { UnfinishedFormValues } from "@/types/forms/admin-delivery";

const service = () => import("@/services/admin/delivery");
const EMPTY: UnfinishedFormValues = { result: "" };

// What came of the call.
export function useUnfinishedResult({ row, t, ui }: UnfinishedResultProps) {
  return useDialogForm({
    loadSchema: loadUnfinishedFormSchema,
    messages: t.errors,
    values: EMPTY,
    problems: t.problems,
    ui,
    save: async ({ result }) =>
      (await service()).saveUnfinishedResult(row.id, {
        result: result || "no_answer",
        version: row.version,
      }),
  });
}
