import type { ProductStatus } from "@/types/catalog/product-status";
import type { AdminMessages } from "@/types/forms/admin";
import type { DeliveryStatus, MoneyStatus } from "@/types/orders/status";

// The status labels of admin lists (shared/admin/list).
export type MenuBadgeProps = {
  hidden: boolean;
  t: Pick<AdminMessages["categories"], "hidden" | "shown">;
};

export type StatusBadgeProps = { status: ProductStatus; label: string };

export type DeliveryBadgeProps = {
  status: DeliveryStatus;
  t: Pick<AdminMessages, "orders">;
};

export type MoneyBadgeProps = {
  status: MoneyStatus;
  t: Pick<AdminMessages, "orders">;
};
