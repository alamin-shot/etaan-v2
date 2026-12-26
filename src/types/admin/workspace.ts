import type { z } from "zod";

import type { ListName } from "@/types/admin/list-tools";
import type {
  workspaceChangeSchema,
  workspaceSchema,
} from "@/validations/api/admin/workspace-schemas";

export type Workspace = z.output<typeof workspaceSchema>;
export type WorkspaceChange = z.output<typeof workspaceChangeSchema>;
export type Favourite = Workspace["favourites"][number];
export type ListView = Workspace["views"][string][number];
export type ViewList = ListName | "orders" | "products";
