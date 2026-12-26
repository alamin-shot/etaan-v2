import type { ORDER_PRINTS } from "@/constants/admin/orders";
import type { OrderBilling } from "@/types/api/admin/billing";
import type { StoreDetails } from "@/types/api/admin/settings";
import type { AdminOrder } from "@/types/api/admin/orders";
import type { SearchViewProps } from "@/types/components/shared/admin-page";
import type { DeliveryText } from "@/types/forms/admin-delivery";
import type { AdminMessages } from "@/types/forms/admin";

export type OrderPrint = (typeof ORDER_PRINTS)[number];

export type OrderPrintViewProps = {
  params: Promise<{ id: string }>;
  kind: OrderPrint;
};

export type PrintSheetProps = {
  order: AdminOrder;
  kind: OrderPrint;
  /** One of several sheets on the page. */
  many?: boolean;
  t: AdminMessages["print"];
};

export type InvoiceNumbersProps = {
  billing: OrderBilling;
  t: AdminMessages["print"];
};

export type OrdersPrintViewProps = SearchViewProps & { kind: OrderPrint };

export type PrintIntroProps = {
  /** With "{count}" in it. */
  title: string;
  /** Orders in the URL, and those that exist. */
  asked: number;
  found: number;
  t: AdminMessages["print"];
};

export type ParcelLabelProps = {
  order: AdminOrder;
  store: StoreDetails;
  t: DeliveryText["label"];
};
