import type { LOGIN_REASONS } from "@/constants/auth/session";

// Why the visitor was sent to login (`?reason=`); only listed values are accepted.
export type LoginReason = (typeof LOGIN_REASONS)[number];
