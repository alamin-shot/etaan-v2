import type { ReactNode } from "react";

import type { AUTH_STATUSES } from "@/constants/auth/auth-status";
import type { User } from "@/types/api/auth";

export type AuthStatus = (typeof AUTH_STATUSES)[number];

// `auth` store (STATE.md): profile and status only, never tokens (§10.8). Per-request (§10.7).
export type AuthState = { status: AuthStatus; user: User | null };

export type AuthActions = {
  setUser: (user: User) => void;
  setAnonymous: () => void;
};

export type AuthStore = AuthState & AuthActions;

export type AuthStoreProviderProps = { children: ReactNode };
