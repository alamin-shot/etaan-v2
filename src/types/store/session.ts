import type { SESSION_STATUSES } from "@/constants/auth/session";

export type SessionStatus = (typeof SESSION_STATUSES)[number];

// `session` store (docs/STATE.md): no user data, read and written by the refresh bucket.
export type SessionState = {
  status: SessionStatus;
  refreshStartedAt: number | null;
};

export type SessionActions = {
  startRefresh: () => void;
  endRefresh: () => void;
  expire: () => void;
};

export type SessionStore = SessionState & SessionActions;
