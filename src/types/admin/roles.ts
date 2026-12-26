import type { z } from "zod";

import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { Messages } from "@/types/i18n/messages";
import type { ItemAction, ItemsText } from "@/types/admin/items";
import type { AdminMessages } from "@/types/forms/admin";
import type {
  createRoleFormSchema,
  createRoleNewSchema,
} from "@/validations/admin/role-form-schemas";
import type {
  roleCreateSchema,
  roleOfSchema,
  roleSchema,
  roleUpdateSchema,
} from "@/validations/api/admin/role-schemas";

export type Role = z.output<typeof roleSchema>;
export type RoleOf = z.output<typeof roleOfSchema>;
export type RoleCreate = z.output<typeof roleCreateSchema>;
export type RoleUpdate = z.output<typeof roleUpdateSchema>;
export type RolesText = Messages["adminRoles"];

export type RoleFormValues = z.infer<ReturnType<typeof createRoleFormSchema>>;
export type RoleNewValues = z.infer<ReturnType<typeof createRoleNewSchema>>;

/** One area with the rights that can be ticked. */
export type RoleArea = {
  id: string;
  label: string;
  rights: FilterOption[];
};

export type RoleNewProps = {
  roles: FilterOption[];
  t: RolesText;
  ui: AdminUiText;
};

export type RoleFormProps = {
  role: Role;
  areas: RoleArea[];
  canSave: boolean;
  t: RolesText;
  ui: AdminUiText;
};

export type RoleGridProps = Pick<RoleFormProps, "areas">;

export type RolesTableProps = {
  items: Role[];
  /** null: the row menu is off. */
  actions: readonly ItemAction[];
  text: ItemsText;
  admin: AdminMessages;
  t: RolesText;
};
