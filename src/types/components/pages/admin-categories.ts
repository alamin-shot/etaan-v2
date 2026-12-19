import type { AdminCategoryRow } from "@/types/api/admin/categories";
import type { AdminMessages } from "@/types/forms/admin";

export type CategoryPermissions = { edit: boolean; delete: boolean };

export type CategoriesTableProps = {
  items: AdminCategoryRow[];
  can: CategoryPermissions;
  t: AdminMessages;
};

export type CategoryRowActionsProps = {
  row: AdminCategoryRow;
  can: CategoryPermissions;
  t: AdminMessages;
};
