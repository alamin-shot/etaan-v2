"use client";

import { useWatch } from "react-hook-form";

import type { StaffInviteValues, StaffText } from "@/types/forms/admin-staff";

// What the chosen role may do; own roles have no line.
export function useRoleHint(t: StaffText) {
  const role = useWatch<StaffInviteValues, "role">({ name: "role" });
  const hints: Readonly<Record<string, string>> = t.roleHints;
  return hints[role];
}
