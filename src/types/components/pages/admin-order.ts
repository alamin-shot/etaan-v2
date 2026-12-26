import type { ReactNode } from "react";

import type { PermissionCode } from "@/types/admin/staff";
import type { QuickAddSetup } from "@/types/admin/quick-add";
import type { AdminOrder } from "@/types/api/admin/orders";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { OrderMessages } from "@/types/components/features/orders";
import type { AdminMessages } from "@/types/forms/admin";
import type { CheckoutMessages } from "@/types/forms/checkout";
import type { OrderActionsState } from "@/types/hooks/admin-orders";

export type AdminOrderText = AdminMessages["order"];

export type OrderViewProps = { params: Promise<{ id: string }> };

export type OrderSectionProps = {
  order: AdminOrder;
  t: AdminMessages;
  tOrders: OrderMessages;
};

export type OrderItemsProps = OrderSectionProps & {
  /** "Change items" shows. */
  canEdit: boolean;
};

/** One column of the order page. */
export type OrderAreaProps = OrderSectionProps & {
  can: (code: PermissionCode) => boolean;
  tCheckout: CheckoutMessages;
};

export type OrderHeaderProps = {
  order: AdminOrder;
  /** This role may print the invoice and the packing slip. */
  canPrint: boolean;
  /** "Order again" shows. */
  canCopy: boolean;
  t: AdminMessages;
};

export type OrderStepsProps = { order: AdminOrder; t: AdminMessages };

export type OrderActionsProps = {
  order: Pick<AdminOrder, "id" | "number" | "version" | "status">;
  /** Who can carry the parcel. */
  couriers: FilterOption[];
  addCourier: QuickAddSetup | null;
  t: AdminMessages;
};

export type OrderDialogsProps = OrderActionsProps & {
  actions: OrderActionsState;
};

export type OrderContactProps = {
  order: Pick<AdminOrder, "id" | "version" | "address">;
  t: AdminOrderText;
  tCheckout: CheckoutMessages;
  /** The address as it is, shown while nobody edits it. */
  children: ReactNode;
};

export type OrderCustomerProps = {
  order: AdminOrder;
  canEdit: boolean;
  t: AdminMessages;
  tCheckout: CheckoutMessages;
};

export type OrderNotesProps = {
  order: AdminOrder;
  canAdd: boolean;
  t: AdminOrderText;
};

export type NoteFormProps = { orderId: string; t: AdminOrderText };
