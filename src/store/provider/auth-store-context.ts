import { createContext } from "react";

import type { createAuthStore } from "@/store/auth/create-auth-store";

// Carries only the store instance (§10.2), never state values.
export const AuthStoreContext = createContext<ReturnType<
  typeof createAuthStore
> | null>(null);
