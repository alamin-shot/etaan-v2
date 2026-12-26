import "server-only";

import { cache } from "react";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffData } from "@/lib/admin/staff-data";
import { workspaceSchema } from "@/validations/api/admin/workspace-schemas";
import type { Workspace } from "@/types/admin/workspace";

// The account's favourites, menu and saved views; one call per page. null: switched off, or not to be
// had now. The admin works without it.
export const readWorkspace = cache(async (): Promise<Workspace | null> => {
  if (!isModuleOn("workspace")) return null;
  const result = await staffData(
    { method: "GET", path: "/admin/me/workspace" },
    workspaceSchema,
  );
  return result.ok ? result.data : null;
});
