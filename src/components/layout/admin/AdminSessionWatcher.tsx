"use client";

import { useAdminBroadcast } from "@/hooks/admin/session/use-admin-broadcast";
import { useAdminThemeSync } from "@/hooks/admin/theme/use-admin-theme-sync";

// Renders nothing: follows logouts from other admin tabs (plan 16 §1) and keeps the
// theme in step (D-273).
export function AdminSessionWatcher() {
  useAdminBroadcast();
  useAdminThemeSync();
  return null;
}
