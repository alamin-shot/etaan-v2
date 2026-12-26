"use client";

import { useMemo } from "react";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { loadChoiceListSchema } from "@/lib/admin/form-loaders/lists";
import { toListForm, toListWrite } from "@/lib/admin/lists/list-form";
import type { ListFormProps } from "@/types/components/pages/admin-lists";

const service = () => import("@/services/admin/lists");

// One of the shop's lists, saved as a whole in its order.
export function useListForm({ list, t, ui }: ListFormProps) {
  const { kind, version } = list;
  const rules = useMemo(() => ({ kind, errors: t.errors }), [kind, t.errors]);
  return useAdminEditor({
    initial: toListForm(list),
    version,
    loadSchema: loadChoiceListSchema,
    messages: rules,
    save: async (values, meta) =>
      (await service()).saveList(kind, toListWrite(kind, values, meta.version)),
    toForm: toListForm,
    problems: t.problems,
    ui,
  });
}
