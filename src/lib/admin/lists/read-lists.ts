import "server-only";

import { cache } from "react";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffData } from "@/lib/admin/staff-data";
import { choiceListsSchema } from "@/validations/api/admin/choice-list-schemas";

// The shop's own lists, once per request; null while the part is off or the call fails.
export const readLists = cache(async () => {
  if (!isModuleOn("lists")) return null;
  const result = await staffData(
    { method: "GET", path: "/admin/lists" },
    choiceListsSchema,
  );
  return result.ok ? result.data.lists : null;
});
