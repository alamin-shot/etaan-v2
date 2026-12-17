import type { BotProtectedRoute } from "@/types/security/bot-check";

// Invisible BotID checks (D-117, D-215, D-237): Deep on login and OTP send, Basic on the forms that
// send an email (newsletter, register, forgot password, resend verification); checkout comes in M8.
// Each path also calls isBotRequest on the server.
export const BOT_PROTECTED_ROUTES: BotProtectedRoute[] = [
  {
    path: "/api/newsletter/subscribe",
    method: "POST",
    advancedOptions: { checkLevel: "basic" },
  },
  {
    path: "/api/auth/login",
    method: "POST",
    advancedOptions: { checkLevel: "deepAnalysis" },
  },
  {
    path: "/api/auth/otp/send",
    method: "POST",
    advancedOptions: { checkLevel: "deepAnalysis" },
  },
  ...[
    "/api/auth/register",
    "/api/auth/password/forgot",
    "/api/auth/email/resend",
  ].map((path): BotProtectedRoute => ({
    path,
    method: "POST",
    advancedOptions: { checkLevel: "basic" },
  })),
];
