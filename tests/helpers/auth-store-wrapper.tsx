import type { ReactNode } from "react";

import { createAuthStore } from "@/store/auth/create-auth-store";
import { AuthStoreContext } from "@/store/provider/auth-store-context";

// A test auth store plus a wrapper that provides it to renderHook/render.
export function authStoreWrapper() {
  const store = createAuthStore();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <AuthStoreContext.Provider value={store}>
      {children}
    </AuthStoreContext.Provider>
  );
  return { store, wrapper };
}
