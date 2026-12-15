import { createStore } from "zustand/vanilla";

import type { AuthStore } from "@/types/store/auth";

// Per-request factory (§10.7): one store per browser mount, never shared on the server. It starts
// "unknown" on the server and the client alike; the client check fills it after load (D-227 Q1).
export function createAuthStore() {
  return createStore<AuthStore>()((set) => ({
    status: "unknown",
    user: null,
    setUser: (user) => set({ status: "authenticated", user }),
    setAnonymous: () => set({ status: "anonymous", user: null }),
  }));
}
