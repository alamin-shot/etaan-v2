// Session status values (`session` store, §12.5).
export const SESSION_STATUSES = ["active", "refreshing", "expired"] as const;

// Refresh bucket (§12.3–12.6, plan 14 §4): wait at most 20 s; refresh retries after 0.5, 1, 2 s.
export const BUCKET_MAX_WAIT_MS = 20_000;
export const REFRESH_RETRY_DELAYS_MS = [500, 1000, 2000] as const;

// The refresh overlay appears only when a refresh takes longer than this (§12.5, no flicker).
export const REFRESH_OVERLAY_DELAY_MS = 400;

// Login page notice reasons accepted from `?reason=` (anything else is ignored, D-236, D-237).
export const LOGIN_REASONS = [
  "expired",
  "password-reset",
  "email-confirmed",
] as const;

// First wait before a sign-up code may be sent again (the register answer is a plain 204).
export const REGISTER_RESEND_AFTER_S = 60;

// Auth pages: the header account link points at plain /login there (no returnTo back to them).
export const AUTH_PAGE_PATHS = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
] as const;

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
