import type { AdminCategoryRow } from "@/types/api/admin/categories";
import type { AdminMessages } from "@/types/forms/admin";
import type { CategoryRowState } from "@/types/hooks/admin-categories";

export type CategoryPermissions = { edit: boolean; delete: boolean };

export type CategoriesTableProps = {
  items: AdminCategoryRow[];
  can: CategoryPermissions;
  t: AdminMessages;
};

export type CategoryRowProps = {
  row: AdminCategoryRow;
  can: CategoryPermissions;
  t: AdminMessages;
};

export type DeleteCategoryDialogProps = {
  name: string;
  actions: CategoryRowState;
  t: AdminMessages;
};
