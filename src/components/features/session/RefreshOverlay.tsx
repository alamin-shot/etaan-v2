"use client";

import { Loader } from "@/components/shared/loader";
import { useRefreshOverlay } from "@/hooks/auth/use-refresh-overlay";
import type { RefreshOverlayProps } from "@/types/components/features/session";

// §12.5: the shared loader over the page while a slow refresh runs; no visible text, no error.
// The page stays mounted underneath, so input and scroll position are kept.
export function RefreshOverlay({ label }: RefreshOverlayProps) {
  return useRefreshOverlay() ? (
    <Loader variant="fullscreen" label={label} />
  ) : null;
}
