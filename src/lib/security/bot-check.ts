import "server-only";

import { checkBotId } from "botid/server";
import { headers } from "next/headers";

import { env } from "@/config/env";
import { botLevel } from "@/lib/security/bot-level";
import type { BotCheckLevel } from "@/types/security/bot-check";

// True when BotID classifies the request as a bot. BotID runs only on Vercel; locally and in CI
// there is no BotID service, so every request passes (D-117).
export async function isBotRequest(level: BotCheckLevel): Promise<boolean> {
  if (!env.VERCEL_ENV) return false;
  const page = (await headers()).get("x-path");
  const verdict = await checkBotId({
    advancedOptions: { checkLevel: botLevel(level, page) },
  });
  return verdict.isBot;
}
