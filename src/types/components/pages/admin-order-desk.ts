import type { OrderQuote } from "@/types/api/admin/order-desk";
import type { AdminOrder } from "@/types/api/admin/orders";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { AdminMessages } from "@/types/forms/admin";
import type {
  OrderDeskText,
  OrderItemLine,
  OrderItemsValues,
  OrderNewRules,
  OrderNewValues,
} from "@/types/forms/admin-order-desk";
import type { OrderMessages } from "@/types/components/features/orders";
import type { OrderItemsState } from "@/types/hooks/admin-order-desk";

export type OrderNewViewProps = StaffAuthViewProps;

/** What the item fields of an order need, on the new page and in "Change items". */
export type OrderItemsText = {
  t: OrderDeskText;
  tOrders: OrderMessages;
  picker: AdminMessages["picker"];
  /** The shop's colour names. */
  colours: FilterOption[];
};

export type OrderNewStart = {
  initial: OrderNewValues;
  /** Started from an order, a customer or a checkout: an old draft isn't offered. */
  prefilled: boolean;
  /** The unfinished checkout this order ends. */
  checkoutId?: string;
};

export type OrderNewFormProps = OrderItemsText &
  OrderNewStart & {
    /** This role may confirm orders. */
    canConfirm: boolean;
    rules: OrderNewRules;
    ui: AdminUiText;
  };

export type OrderItemsFieldsProps = OrderItemsText & { orderId?: string };

export type OrderLineRowProps = {
  line: OrderItemLine;
  priced?: OrderQuote["lines"][number];
  onQty: OrderItemsState["setQty"];
  onRemove: OrderItemsState["remove"];
  t: OrderDeskText["items"];
};

export type DiscountFieldsProps = {
  kind: OrderItemsValues["kind"];
  t: OrderDeskText["discount"];
};

export type QuoteSummaryProps = Pick<
  OrderItemsState,
  "quote" | "status" | "retry"
> &
  Pick<OrderItemsText, "t" | "tOrders">;

export type CustomerFoundProps = { t: OrderDeskText["customer"] };

export type OrderEditProps = OrderItemsText & {
  order: Pick<AdminOrder, "id" | "number" | "version">;
  initial: OrderItemsValues;
  ui: AdminUiText;
};

export type OrderEditDrawerProps = OrderEditProps & {
  open: boolean;
  onClose: () => void;
};
