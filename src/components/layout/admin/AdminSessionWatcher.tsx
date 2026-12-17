"use client";

import { useAdminBroadcast } from "@/hooks/admin/session/use-admin-broadcast";

// Renders nothing: follows logouts from other admin tabs (plan 16 §1).
export function AdminSessionWatcher() {
  useAdminBroadcast();
  return null;
}
