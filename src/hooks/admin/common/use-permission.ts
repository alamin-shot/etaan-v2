"use client";

import { useAdminSessionStore } from "@/hooks/store/use-admin-session-store";
import { selectStaff } from "@/store/admin/session/admin-session-selectors";
import type { HasPermission } from "@/types/hooks/admin-list";

// UI hint only (plan 07 §4): hides what the role cannot use. The server checks every request.
export function usePermission(): HasPermission {
  const staff = useAdminSessionStore(selectStaff);
  return (code) => staff?.permissions.includes(code) ?? false;
}
