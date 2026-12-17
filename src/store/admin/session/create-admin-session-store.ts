import { createStore } from "zustand/vanilla";

import type { AdminSessionStore } from "@/types/store/admin";
import type { Staff } from "@/types/api/admin/auth";

// Per-request factory (§10.7): one store per console mount, filled from the server's check.
export function createAdminSessionStore(staff: Staff) {
  return createStore<AdminSessionStore>()((set) => ({
    staff,
    idleSecondsLeft: null,
    setStaff: (next) => set({ staff: next }),
    setIdleSecondsLeft: (idleSecondsLeft) => set({ idleSecondsLeft }),
  }));
}
