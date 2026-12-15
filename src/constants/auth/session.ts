// Session status values (`session` store, §12.5).
export const SESSION_STATUSES = ["active", "refreshing", "expired"] as const;

// Refresh bucket (§12.3–12.6, plan 14 §4): wait at most 20 s; refresh retries after 0.5, 1, 2 s.
export const BUCKET_MAX_WAIT_MS = 20_000;
export const REFRESH_RETRY_DELAYS_MS = [500, 1000, 2000] as const;

// The refresh overlay appears only when a refresh takes longer than this (§12.5, no flicker).
export const REFRESH_OVERLAY_DELAY_MS = 400;

// Total failure: the expiry toast is readable this long before the page goes to login (§12.7).
export const EXPIRY_NOTICE_MS = 3000;

// Cross-tab coordination (§12.10): one Web Lock for refresh, one channel for auth events.
export const AUTH_LOCK_NAME = "auth-refresh";
export const AUTH_CHANNEL_NAME = "auth";
export const AUTH_MESSAGES = ["login", "logout", "refreshed"] as const;

// Never bucketed (§12.4): their own 401 is the real answer. `/auth/me` is not listed: an
// expired access token there is refreshed like any other request.
export const UNBUCKETED_AUTH_PATHS = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/logout",
  "/auth/otp/",
  "/auth/password/",
  "/auth/email/",
  "/auth/oauth/",
] as const;
