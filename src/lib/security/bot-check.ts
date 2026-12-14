import "server-only";

import { checkBotId } from "botid/server";

import { env } from "@/config/env";
import type { BotCheckLevel } from "@/types/security/bot-check";

// True when BotID classifies the request as a bot. BotID runs only on Vercel; locally and in CI
// there is no BotID service, so every request passes (D-117).
export async function isBotRequest(level: BotCheckLevel): Promise<boolean> {
  if (!env.VERCEL_ENV) return false;
  const verdict = await checkBotId({ advancedOptions: { checkLevel: level } });
  return verdict.isBot;
}
