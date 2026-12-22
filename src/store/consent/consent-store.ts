import { create } from "zustand";

import type { ConsentStore } from "@/types/store/consent";

// Module-level (§10.7): no user data, and always "loading" on the server. The cookie is the memory;
// this only shares the answer between the banner, the settings and the script.
export const useConsentStoreBase = create<ConsentStore>()((set) => ({
  choice: "loading",
  settingsOpen: false,
  setChoice: (choice) => set({ choice }),
  openSettings: () => set({ settingsOpen: true }),
  closeSettings: () => set({ settingsOpen: false }),
}));
