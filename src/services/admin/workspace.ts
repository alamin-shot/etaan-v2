import { adminRequest } from "@/lib/admin/http/admin-request";
import { workspaceSchema } from "@/validations/api/admin/workspace-schemas";
import type { WorkspaceChange } from "@/types/admin/workspace";

// Favourites, menu entries and saved views of the signed-in account (BACKEND-ADMIN §23).
export const saveWorkspace = (data: WorkspaceChange) =>
  adminRequest({ method: "PUT", url: "/me/workspace", data }, workspaceSchema);
