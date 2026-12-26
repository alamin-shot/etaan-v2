import "server-only";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { ownPagesSchema } from "@/validations/api/content/own-pages-schema";
import type { OwnPage } from "@/types/api/content";
import type { Result } from "@/types/api/result";

// Pages staff added besides the seven fixed ones; none until the backend has them.
export async function getOwnPages(): Promise<Result<OwnPage[]>> {
  if (!isModuleOn("contentTools")) {
    return { ok: true, data: [], meta: undefined };
  }
  const result = await callDataSource(
    { method: "GET", path: "/content/pages" },
    ownPagesSchema,
  );
  return result.ok ? { ...result, data: result.data.items } : result;
}
