import { initBotId } from "botid/client/core";
import { config } from "zod/v4/core";

import { BOT_PROTECTED_ROUTES } from "@/config/security/bot-protected-routes";

// Zod in the browser without its JIT: the JIT first probes `new Function`, which our CSP blocks
// (no 'unsafe-eval', D-086) and reports as a violation. Set before any schema runs.
config({ jitless: true });

// Loads BotID's invisible check for the protected routes (D-117, D-215). No visible challenge.
initBotId({ protect: BOT_PROTECTED_ROUTES });
