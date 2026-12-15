import type { AUTH_MESSAGES } from "@/constants/auth/session";

// Messages between tabs on the "auth" BroadcastChannel (§12.10).
export type AuthMessage = (typeof AUTH_MESSAGES)[number];
