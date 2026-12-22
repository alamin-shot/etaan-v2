import { DEEP_BOT_PAGES } from "@/constants/security/bot-pages";
import type { BotProtectedRoute } from "@/types/security/bot-check";

// What BotID's invisible check covers (D-117, D-215, D-297). BotID keeps this very list and reads it at
// every request, so with-bot-check.ts can add the current page while a Basic call runs. The server
// checks again in isBotRequest.
export const BOT_PROTECTED_ROUTES: BotProtectedRoute[] = DEEP_BOT_PAGES.map(
  (path) => ({
    path,
    method: "POST",
    advancedOptions: { checkLevel: "deepAnalysis" },
  }),
);
