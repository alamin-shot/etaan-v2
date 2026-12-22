import type { BotProtectedRoute } from "@/types/security/bot-check";

// Invisible BotID checks (D-117, D-215, D-240): Deep on the sign-in code send and staff sign-in, Basic on the
// newsletter (it sends an email). Checkout (L7–L8): Basic on start, Deep on the SMS code and on
// placing the order; "*" is the checkout id. Each path also calls isBotRequest on the
// server.
export const BOT_PROTECTED_ROUTES: BotProtectedRoute[] = [
  {
    path: "/api/newsletter/subscribe",
    method: "POST",
    advancedOptions: { checkLevel: "basic" },
  },
  {
    path: "/api/auth/otp/send",
    method: "POST",
    advancedOptions: { checkLevel: "deepAnalysis" },
  },
  {
    path: "/api/checkout/sessions",
    method: "POST",
    advancedOptions: { checkLevel: "basic" },
  },
  {
    path: "/api/checkout/*/phone-code",
    method: "POST",
    advancedOptions: { checkLevel: "deepAnalysis" },
  },
  {
    path: "/api/checkout/*/place-order",
    method: "POST",
    advancedOptions: { checkLevel: "deepAnalysis" },
  },
  // Staff sign-in, step 1 (plan 16 §3).
  {
    path: "/admin/api/auth/login",
    method: "POST",
    advancedOptions: { checkLevel: "deepAnalysis" },
  },
];
