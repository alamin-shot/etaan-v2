import type { StaffTime } from "@/types/admin/staff-time";
import type { QuickAddSetup } from "@/types/admin/quick-add";
import type { OrderBulk } from "@/types/api/admin/order-desk";
import type { ListChoices } from "@/types/admin/lists";
import type { AdminOrderRow } from "@/types/api/admin/orders";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { PanelText } from "@/types/components/shared/admin-side-panel";
import type { AdminMessages } from "@/types/forms/admin";
import type { OrderBulkInput } from "@/types/hooks/admin-order-bulk";
import type { BulkNotice } from "@/types/hooks/admin-products";
import type {
  OrderDeskErrors,
  OrderDeskText,
} from "@/types/forms/admin-order-desk";

export type OrdersViewProps = StaffAuthViewProps;

export type OrderDeskChoices = {
  t: OrderDeskText;
  couriers: FilterOption[];
  addCourier: QuickAddSetup | null;
  tags: ListChoices;
};

export type OrderFiltersProps = {
  t: AdminMessages;
  /** The order desk is on: its own filters show behind "More filters". */
  desk: OrderDeskChoices | null;
};

// A list row with money, date and phone already worded on the server (no hydration drift).
export type OrderTableRow = AdminOrderRow & {
  placed: StaffTime;
  totalText: string;
  phoneText: string;
  /** "Facebook"; missing until the order desk is on. */
  sourceText?: string;
  tagTexts: string[];
};

export type OrderNumberLinkProps = { row: OrderTableRow };

export type OrderRowCardProps = { row: OrderTableRow; t: AdminMessages };

export type OrdersTableProps = {
  rows: OrderTableRow[];
  /** Bulk steps show when the order desk is on. */
  desk: (OrderDeskChoices & { ui: AdminUiText }) | null;
  prints: OrderBulkInput["prints"];
  peek: PanelText;
  t: AdminMessages;
};

export type BulkShipDialogProps = NonNullable<OrdersTableProps["desk"]> & {
  orders: Pick<OrderTableRow, "id" | "number">[];
  pending: boolean;
  onShip: (step: Extract<OrderBulk, { to: "shipped" }>) => void;
  onClose: () => void;
};

export type TableNoticeProps = { notice: BulkNotice | null };

export type SavedViewsProps = {
  t: OrderDeskText["views"];
  errors: OrderDeskErrors;
  ui: AdminUiText;
};

export type OrdersActionsProps = {
  searchParams: OrdersViewProps["searchParams"];
};
