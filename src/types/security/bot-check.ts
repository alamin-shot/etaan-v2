import type { initBotId } from "botid/client/core";

// Routes the BotID client script protects (same shape BotID's initBotId expects).
export type BotProtectedRoute = Parameters<
  typeof initBotId
>[0]["protect"][number];

export type BotCheckLevel = "basic" | "deepAnalysis";
