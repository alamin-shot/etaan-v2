import type { OrderBulk } from "@/types/api/admin/order-desk";
import type { BulkAction } from "@/types/components/shared/admin-list";
import type { OrderTableRow } from "@/types/components/pages/admin-orders";
import type { AdminMessages } from "@/types/forms/admin";
import type { OrderDeskText } from "@/types/forms/admin-order-desk";
import type {
  BulkSelectionState,
  HasPermission,
} from "@/types/hooks/admin-list";
import type { BulkNotice } from "@/types/hooks/admin-products";

export type BulkStep = OrderBulk["to"];

export type OrderBulkPrint = { kind: "invoice" | "label"; label: string };

export type OrderBulkInput = {
  can: HasPermission;
  /** The ticked rows of this page. */
  rows: readonly Pick<OrderTableRow, "id" | "status">[];
  step: (to: BulkStep) => void;
  settle: () => void;
  /** null while the order desk is off. */
  desk: Pick<OrderDeskText, "bulk"> | null;
  /** Besides packing slips. With invoices, payouts take the place of "Mark as settled". */
  prints: readonly OrderBulkPrint[];
  t: AdminMessages["orders"];
};

/** Steps for several orders at once. */
export type OrderBulkState = {
  pending: boolean;
  /** The dialog that asks for a courier and the tracking numbers. */
  shipping: boolean;
  start: (to: BulkStep, ids: string[]) => void;
  run: (step: OrderBulk) => void;
  close: () => void;
};

export type OrdersTableState = {
  bulk: OrderBulkState;
  /** The ticked rows of this page. */
  ticked: OrderTableRow[];
  selection: BulkSelectionState;
  notice: BulkNotice | null;
  /** What this role may do with ticked orders; none: no tick boxes. */
  actions: BulkAction[];
  settle: {
    open: boolean;
    pending: boolean;
    cancel: () => void;
    confirm: () => void;
  };
};
