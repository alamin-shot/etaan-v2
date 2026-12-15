"use client";

import { REFRESH_OVERLAY_DELAY_MS } from "@/constants/auth/session";
import { useDelayedFlag } from "@/hooks/common/use-delayed-flag";
import { useSessionStore } from "@/hooks/store/use-session-store";
import { selectIsRefreshing } from "@/store/session/session-selectors";

// §12.5: the overlay shows only when a refresh runs longer than ~400 ms.
export function useRefreshOverlay() {
  const refreshing = useSessionStore(selectIsRefreshing);
  return useDelayedFlag(refreshing, REFRESH_OVERLAY_DELAY_MS);
}
