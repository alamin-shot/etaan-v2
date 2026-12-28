import "server-only";

import type { z } from "zod";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffRead } from "@/lib/api-handlers/admin/staff-read";
import { jsonErrorOf } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { fillPattern } from "@/lib/server-functions/routes/fill-pattern";
import type { ModuleRead } from "@/types/admin/staff-read";
import type { QueryValue } from "@/types/data-source/request";
import type { ServerRoute } from "@/types/server-functions/server-call";

// One browser read of an admin part (D-312) as a route row; 404 while the part is off.
export const moduleRead = <
  Q extends z.ZodType<Record<string, QueryValue>>,
  R extends z.ZodType,
>({
  module,
  pattern,
  ...call
}: ModuleRead<Q, R>): ServerRoute => ({
  method: "GET",
  pattern,
  handler: (request, params) => {
    const path = fillPattern(pattern, params);
    return isModuleOn(module) && path !== null
      ? staffRead(request, { ...call, path: `/admin${path}` })
      : jsonErrorOf(
          404,
          "NOT_FOUND",
          "Not found.",
          requestIdOf(request.headers),
        );
  },
});
