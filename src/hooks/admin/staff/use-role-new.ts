"use client";

import { useRouter } from "next/navigation";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadRoleNewSchema } from "@/lib/admin/form-loaders/roles";
import { roleHref } from "@/lib/admin/roles/roles-href";
import type { RoleNewProps, RoleNewValues } from "@/types/admin/roles";

const service = () => import("@/services/admin/roles");
const EMPTY: RoleNewValues = { name: "", from: "" };

// A new role starts as a copy; then its page opens.
export function useRoleNew({ t, ui }: RoleNewProps) {
  const router = useRouter();
  return useDialogForm({
    loadSchema: loadRoleNewSchema,
    messages: t.errors,
    values: EMPTY,
    problems: t.problems,
    ui,
    save: async (values, key) => {
      const result = await (await service()).createRole(values, key);
      if (result.ok) router.push(roleHref(result.data.id));
      return result;
    },
  });
}
