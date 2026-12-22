import { DEEP_BOT_PAGES } from "@/constants/security/bot-pages";
import type { BotCheckLevel } from "@/types/security/bot-check";

// BotID wants the same level in the browser and on the server. A Basic call made on a Deep page was
// checked Deep there. `path` comes from the browser, so it can only raise the level, never lower it.
export const botLevel = (
  required: BotCheckLevel,
  path: string | null,
): BotCheckLevel =>
  DEEP_BOT_PAGES.some((page) => page === path) ? "deepAnalysis" : required;
