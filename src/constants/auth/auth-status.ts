// `auth` store status: unknown until the first check (D-227 Q1 B: after load, client-side).
export const AUTH_STATUSES = ["unknown", "anonymous", "authenticated"] as const;
