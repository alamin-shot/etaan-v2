import type { z } from "zod";

import type { PermissionCode } from "@/types/admin/staff";
import type { DataSourceRequest } from "@/types/data-source/request";

// One staff change of an order, as our server sends it on.
export type StaffOrderWrite<B extends z.ZodType, R extends z.ZodType> = {
  permission: PermissionCode;
  method: "POST" | "PATCH";
  path: DataSourceRequest["path"];
  body: B;
  result: R;
  /** Shop caches this change makes old. */
  tags?: (saved: z.output<R>) => string[];
};
