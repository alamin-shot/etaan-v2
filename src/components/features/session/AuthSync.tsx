"use client";

import { useAuthSync } from "@/hooks/auth/use-auth-sync";

// Renders nothing: fills the auth store after load and follows other tabs (D-227 Q1, §12.10).
export function AuthSync() {
  useAuthSync();
  return null;
}
