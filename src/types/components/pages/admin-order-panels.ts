import type { AdminOrder } from "@/types/api/admin/orders";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { CalendarLabels } from "@/types/components/ui/calendar";
import type { AdminMessages } from "@/types/forms/admin";
import type { OrderDeskText } from "@/types/forms/admin-order-desk";

export type OrderCallFormProps = {
  orderId: string;
  /** This role may confirm orders. */
  canConfirm: boolean;
  calendar: CalendarLabels;
  t: OrderDeskText;
  ui: AdminUiText;
};

export type OrderCallsProps = {
  order: AdminOrder;
  canAdd: boolean;
  canConfirm: boolean;
  admin: AdminMessages;
};

export type OrderLabelsFormProps = {
  order: Pick<AdminOrder, "id" | "version" | "tags" | "assignee">;
  staff: FilterOption[];
  tags: FilterOption[];
  t: OrderDeskText;
  ui: AdminUiText;
};

export type OrderLabelsProps = {
  order: AdminOrder;
  canEdit: boolean;
  admin: AdminMessages;
};

export type OrderTagsProps = {
  /** Already in words. */
  tags: readonly string[];
};
