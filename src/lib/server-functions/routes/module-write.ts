import "server-only";

import type { z } from "zod";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffWrite } from "@/lib/api-handlers/admin/staff-write";
import { jsonErrorOf } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import type { ModuleWrite } from "@/types/admin/staff-write";
import type { ServerRoute } from "@/types/server-functions/server-call";

const ID = /^[a-zA-Z0-9_-]{1,120}$/;

// One write of an admin part (D-312) as a route row. While the part is off, or with an id that can't
// exist, the answer is a plain 404 and the backend is not asked.
export function moduleWrite<B extends z.ZodType, R extends z.ZodType>({
  module,
  pattern,
  tags,
  ...call
}: ModuleWrite<B, R>): ServerRoute {
  return {
    method: call.method,
    pattern,
    handler: (request, params) => {
      if (
        !isModuleOn(module) ||
        !Object.values(params).every((id) => ID.test(id))
      ) {
        const requestId = requestIdOf(request.headers);
        return jsonErrorOf(404, "NOT_FOUND", "Not found.", requestId);
      }
      const path = pattern.replace(/:(\w+)/g, (_, name) => params[name] ?? "");
      return staffWrite(request, {
        ...call,
        path: `/admin${path}`,
        tags: tags && ((saved: z.output<R>) => tags(saved, params)),
      });
    },
  };
}
