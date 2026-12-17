import { createContext } from "react";

import type { createAdminSessionStore } from "@/store/admin/session/create-admin-session-store";

// Carries only the store instance (§10.2), never state values.
export const AdminSessionContext = createContext<ReturnType<
  typeof createAdminSessionStore
> | null>(null);
