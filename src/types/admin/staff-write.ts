import type { z } from "zod";

import type { AdminSwitch } from "@/types/admin/modules";
import type { PermissionCode } from "@/types/admin/staff";
import type {
  DataSourceRequest,
  HttpMethod,
} from "@/types/data-source/request";
import type { RateLimitRule } from "@/types/security/rate-limit";
import type { RouteParams } from "@/types/server-functions/server-call";

type WriteMethod = Exclude<HttpMethod, "GET">;

// One staff change, as our server sends it on. `result`: z.undefined() for a 204 answer.
export type StaffWrite<B extends z.ZodType, R extends z.ZodType> = {
  permission: PermissionCode;
  method: WriteMethod;
  path: DataSourceRequest["path"];
  /** Leave out for a call without a body. */
  body?: B;
  result: R;
  /** The limit per staff member; 60 catalogue changes a minute when left out. */
  rule?: RateLimitRule;
  /** The largest body, in bytes; 16 KB-size lists fit the default. */
  bodyBytes?: number;
  /** The call must carry an Idempotency-Key, which goes on to the backend. */
  keyed?: boolean;
  /** A rule only our server checks: an error code refuses the body (422). */
  refuse?: (body: z.output<B>) => Promise<string | null>;
  /** Shop caches this change makes old. */
  tags?: (saved: z.output<R>) => readonly string[];
};

// One write of an admin part, as a row of its route table: the backend path is /admin + pattern.
export type ModuleWrite<B extends z.ZodType, R extends z.ZodType> = Omit<
  StaffWrite<B, R>,
  "path" | "tags"
> & {
  module: AdminSwitch;
  pattern: `/${string}`;
  tags?: (saved: z.output<R>, params: RouteParams) => readonly string[];
};
