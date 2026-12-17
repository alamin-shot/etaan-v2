"use client";

import { useState } from "react";

import { AdminSessionContext } from "./admin-session-context";
import { createAdminSessionStore } from "@/store/admin/session/create-admin-session-store";
import type { AdminSessionProviderProps } from "@/types/store/admin";

// Thin per-request provider (§10.7): useState creates the store once per mount (the one hook
// allowed here), from the staff profile the console layout checked on the server.
export function AdminSessionProvider({
  init,
  children,
}: AdminSessionProviderProps) {
  const [store] = useState(() => createAdminSessionStore(init));
  return (
    <AdminSessionContext.Provider value={store}>
      {children}
    </AdminSessionContext.Provider>
  );
}
