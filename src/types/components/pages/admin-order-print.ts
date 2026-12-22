import type { ORDER_PRINTS } from "@/constants/admin/orders";
import type { AdminOrder } from "@/types/api/admin/orders";
import type { AdminMessages } from "@/types/forms/admin";

export type OrderPrint = (typeof ORDER_PRINTS)[number];

export type OrderPrintViewProps = {
  params: Promise<{ id: string }>;
  kind: OrderPrint;
};

export type PrintSheetProps = {
  order: AdminOrder;
  kind: OrderPrint;
  t: AdminMessages["print"];
};

export type PrintButtonProps = { label: string };
