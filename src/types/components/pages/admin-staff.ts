import type { StaffRow } from "@/types/api/admin/staff-accounts";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { AdminMessages } from "@/types/forms/admin";
import type { StaffText } from "@/types/forms/admin-staff";

export type StaffDialogText = {
  t: StaffText;
  ui: AdminUiText;
  /** Role names for the Select. */
  roles: FilterOption[];
  /** An unused invitation can be deleted. */
  canRemove: boolean;
};

export type StaffTableProps = {
  rows: StaffRow[];
  admin: AdminMessages;
  text: StaffDialogText;
};

export type RoleCellProps = { row: StaffRow; names: AdminMessages["roles"] };

export type StaffActionsProps = StaffDialogText & { row: StaffRow };

export type StaffDialogProps = { open: boolean; onClose: () => void };

export type StaffEditDialogProps = StaffActionsProps & StaffDialogProps;

export type StaffInviteDialogProps = StaffDialogText & StaffDialogProps;

export type AcceptInviteFormProps = { token: string; t: StaffText };
