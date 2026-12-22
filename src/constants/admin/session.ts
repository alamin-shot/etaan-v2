// Staff sessions (D-162): access 15 min, 8 h absolute, idle logout after 30 min with a warning
// 2 min before, no "Remember me". Cross-tab: own lock and channel (Part 7 §6).
export const ADMIN_IDLE_MINUTES = 30;
export const ADMIN_IDLE_WARNING_SECONDS = 120;
export const ADMIN_SESSION_MAX_HOURS = 8;
export const ADMIN_CHALLENGE_TTL_S = 5 * 60;
// The audit log keeps this much of the browser's name.
export const USER_AGENT_MAX = 300;
export const ADMIN_LOCK_NAME = "adm-refresh";
export const ADMIN_CHANNEL_NAME = "admin-auth";
export const ADMIN_MESSAGES = ["login", "logout", "activity"] as const;

// /login?reason=… notices on the admin host.
export const ADMIN_LOGIN_REASONS = ["expired", "idle"] as const;
