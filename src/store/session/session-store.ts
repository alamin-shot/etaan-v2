import { create } from "zustand";
import { devtools } from "zustand/middleware";

import type { SessionStore } from "@/types/store/session";

// Module-level store (§10.7, STATE.md): holds no user data and renders nothing on the server.
// Once expired it stays expired until the page is left (SessionWatcher signs out and navigates).
export const useSessionStoreBase = create<SessionStore>()(
  devtools(
    (set, get) => ({
      status: "active",
      refreshStartedAt: null,
      startRefresh: () => {
        if (get().status === "expired") return;
        set(
          { status: "refreshing", refreshStartedAt: Date.now() },
          false,
          "session/startRefresh",
        );
      },
      endRefresh: () => {
        if (get().status === "expired") return;
        set(
          { status: "active", refreshStartedAt: null },
          false,
          "session/endRefresh",
        );
      },
      expire: () =>
        set(
          { status: "expired", refreshStartedAt: null },
          false,
          "session/expire",
        ),
    }),
    { name: "session", enabled: process.env.NODE_ENV === "development" },
  ),
);
