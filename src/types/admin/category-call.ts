import type { z } from "zod";

import type { PermissionCode } from "@/types/admin/staff";
import type { HttpMethod } from "@/types/data-source/request";

// One category call to the backend (L3): `path` is the category path, `suffix` e.g. "/move".
export type CategoryCall = {
  method: HttpMethod;
  permission: PermissionCode;
  path?: string;
  suffix?: string;
  body?: z.ZodType;
};
