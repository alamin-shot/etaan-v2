import { BOT_PROTECTED_ROUTES } from "@/config/security/bot-protected-routes";
import { BASIC_BOT_CALLS } from "@/constants/security/bot-pages";
import type { BotProtectedRoute } from "@/types/security/bot-check";

// Browser: a Basic call is posted to whatever page the visitor is on, so that page is protected
// while the call runs, and only then: other calls never wait for BotID (D-297).
export async function withBotCheck<T>(
  url: string | undefined,
  run: () => Promise<T>,
): Promise<T> {
  if (!BASIC_BOT_CALLS.some((call) => call === url)) return run();
  const route: BotProtectedRoute = {
    path: window.location.pathname,
    method: "POST",
    advancedOptions: { checkLevel: "basic" },
  };
  BOT_PROTECTED_ROUTES.push(route);
  try {
    return await run();
  } finally {
    BOT_PROTECTED_ROUTES.splice(BOT_PROTECTED_ROUTES.indexOf(route), 1);
  }
}
