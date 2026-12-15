import type { BotProtectedRoute } from "@/types/security/bot-check";

// Invisible BotID checks (D-117, D-215). Email-sending forms use Basic, login Deep; register, OTP
// send and checkout are added with their routes (M5/M6). Each path also calls isBotRequest on the server.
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
];
