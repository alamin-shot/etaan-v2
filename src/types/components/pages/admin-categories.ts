import type { AdminCategoryRow } from "@/types/api/admin/categories";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";
import type { AdminMessages } from "@/types/forms/admin";
import type { CategoryRowState } from "@/types/hooks/admin-categories";

export type CategoryPermissions = {
  edit: boolean;
  delete: boolean;
  /** Put the category's products in order (plan 26 C). */
  arrange: boolean;
};

export type CategoriesViewProps = StaffAuthViewProps;

/** A top row or group, and the rows under it. */
export type CategoryGroupRows = {
  head: AdminCategoryRow;
  rows: AdminCategoryRow[];
};

export type CategoryGroupProps = CategoryGroupRows & {
  can: CategoryPermissions;
  t: AdminMessages;
};

export type CategoriesTableProps = {
  caption: string;
  groups: CategoryGroupRows[];
  can: CategoryPermissions;
  t: AdminMessages;
};

export type CategoryRowProps = {
  row: AdminCategoryRow;
  can: CategoryPermissions;
  t: AdminMessages;
  /** Folds the rows under a group. */
  fold?: { open: boolean; onToggle: () => void };
};

export type DeleteCategoryDialogProps = {
  name: string;
  actions: CategoryRowState;
  t: AdminMessages;
};
