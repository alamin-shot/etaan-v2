import type { StaffTime } from "@/types/admin/staff-time";
import type { AdminOrderRow, OrderCounts } from "@/types/api/admin/orders";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";
import type { AdminMessages } from "@/types/forms/admin";

export type OrdersViewProps = StaffAuthViewProps;

export type OrdersSummaryProps = {
  counts: OrderCounts;
  /** The URL of the list being shown (page 1), to mark its card. */
  current: string;
  t: AdminMessages;
};

export type OrderFiltersProps = { t: AdminMessages };

// A list row with money, date and phone already worded on the server (no hydration drift).
export type OrderTableRow = AdminOrderRow & {
  placed: StaffTime;
  totalText: string;
  phoneText: string;
};

export type OrdersTableProps = { rows: OrderTableRow[]; t: AdminMessages };
