import "server-only";

import type { NextRequest } from "next/server";

import { jsonErrorOf } from "@/lib/api-proxy/json-response";
import { isBotRequest } from "@/lib/security/bot-check";
import { isSameOrigin } from "@/lib/security/is-same-origin";
import type { BotCheckLevel } from "@/types/security/bot-check";

// First checks of every state-changing handler: same origin (CSRF, Part 3), then BotID when the
// route is bot-protected (D-117). A response = reject; null = go on.
export async function guardStateChange(
  request: NextRequest,
  requestId: string,
  botLevel?: BotCheckLevel,
) {
  const forbidden = () =>
    jsonErrorOf(403, "FORBIDDEN", "Forbidden.", requestId);
  if (!isSameOrigin(request.headers)) return forbidden();
  if (botLevel && (await isBotRequest(botLevel))) return forbidden();
  return null;
}
