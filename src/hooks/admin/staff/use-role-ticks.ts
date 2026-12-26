"use client";

import { useController } from "react-hook-form";

import { tickPermission } from "@/lib/admin/roles/tick-permission";
import type { RoleFormValues } from "@/types/admin/roles";

// The ticked rights of the surrounding form.
export function useRoleTicks() {
  const { field, fieldState } = useController<RoleFormValues, "permissions">({
    name: "permissions",
  });
  return {
    has: (code: string) => field.value.includes(code),
    tick: (code: string) => field.onChange(tickPermission(field.value, code)),
    error: fieldState.error?.message,
  };
}
