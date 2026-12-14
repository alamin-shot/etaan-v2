import { initBotId } from "botid/client/core";

import { BOT_PROTECTED_ROUTES } from "@/config/security/bot-protected-routes";

// Loads BotID's invisible check for the protected routes (D-117, D-215). No visible challenge.
initBotId({ protect: BOT_PROTECTED_ROUTES });
