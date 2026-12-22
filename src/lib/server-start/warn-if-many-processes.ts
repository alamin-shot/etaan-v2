import "server-only";

import cluster from "node:cluster";

import { env } from "@/config/env";
import { serverLog } from "@/lib/log/server-log";
import { otherProcesses } from "@/lib/server-start/other-processes";

// The rate limits count in memory, so two processes would each allow the full number (D-305). Only a
// warning: a check that fails must never keep the shop closed.
export function warnIfManyProcesses() {
  if (env.APP_ENV !== "production" || env.UPSTASH_REDIS_REST_URL) return;
  try {
    const others = otherProcesses(env.SHOP_HOST);
    if (!cluster.isWorker && !others.length) return;
    serverLog("warn", "more_than_one_process", {
      reason: `Rate limits need ONE process (docs/DEPLOY-VPS.md). Cluster mode: ${cluster.isWorker}. Also running: ${others.join(", ") || "none seen"}.`,
    });
  } catch {
    serverLog("warn", "process_check_failed", {});
  }
}
