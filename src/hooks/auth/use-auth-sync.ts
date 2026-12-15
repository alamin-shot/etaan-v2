"use client";

import { useBroadcastAuth } from "@/hooks/auth/use-broadcast-auth";
import { useHydrateAuth } from "@/hooks/auth/use-hydrate-auth";

// First-load auth state (D-227 Q1 B) plus cross-tab login/logout (§12.10).
export function useAuthSync() {
  useHydrateAuth();
  useBroadcastAuth();
}
