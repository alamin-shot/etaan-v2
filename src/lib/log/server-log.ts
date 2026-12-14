import "server-only";

import type { ServerLogFields } from "@/types/log/server-log";

// One structured line per event on the server (stdout/stderr is collected by the host).
// Callers pass only non-sensitive fields: codes, paths, counts; never bodies, emails or tokens (§14.5).
export function serverLog(
  level: "warn" | "error",
  event: string,
  fields: ServerLogFields,
) {
  const line = JSON.stringify({
    level,
    event,
    at: new Date().toISOString(),
    ...fields,
  });
  // eslint-disable-next-line no-console -- the server log sink (D-213)
  console[level](line);
}
