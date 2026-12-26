import type { z } from "zod";

import type { AdminSwitch } from "@/types/admin/modules";
import type { PermissionCode } from "@/types/admin/staff";
import type {
  DataSourceRequest,
  QueryValue,
} from "@/types/data-source/request";

// One staff read: a checked query goes on to the backend.
export type StaffRead<
  Q extends z.ZodType<Record<string, QueryValue>>,
  R extends z.ZodType,
> = {
  permission: PermissionCode;
  path: DataSourceRequest["path"];
  query: Q;
  result: R;
};

// One browser read of an admin part, as a row of its route table: the backend path is /admin +
// pattern.
export type ModuleRead<
  Q extends z.ZodType<Record<string, QueryValue>>,
  R extends z.ZodType,
> = Omit<StaffRead<Q, R>, "path"> & {
  module: AdminSwitch;
  pattern: `/${string}`;
};

/** A list as a CSV file at its own address. */
export type StaffCsvExport<
  Q extends z.ZodType<Record<string, QueryValue>>,
  R extends z.ZodType,
> = {
  module: AdminSwitch;
  permission: PermissionCode;
  query: Q;
  result: R;
  /** The backend call for a checked query. */
  read: (query: z.output<Q>) => Pick<DataSourceRequest, "path" | "query">;
  file: (
    data: z.output<R>,
    query: z.output<Q>,
  ) => { csv: string; name: string };
};
