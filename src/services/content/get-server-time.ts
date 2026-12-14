import "server-only";

import { callDataSource } from "@/lib/data-source/call-data-source";
import { serverTimeSchema } from "@/validations/api/content/promotions-schemas";
import type { ServerTime } from "@/types/api/promotions";
import type { Result } from "@/types/api/result";

// GET /time: never cached; call it only inside a dynamic hole (countdowns, D-034).
export async function getServerTime(): Promise<Result<ServerTime>> {
  return callDataSource({ method: "GET", path: "/time" }, serverTimeSchema);
}
