import type { OrderSummary } from "@/types/api/orders";
import type { Pagination } from "@/types/api/pagination";
import type { OrderMessages } from "@/types/components/features/orders";
import type { RawSearchParams } from "@/types/params/listing";

export type AccountOrdersViewProps = {
  searchParams: Promise<RawSearchParams>;
};

export type OrdersDataProps = AccountOrdersViewProps & { t: OrderMessages };

export type OrderRowProps = { order: OrderSummary; t: OrderMessages };

export type OrdersPagerProps = { pagination: Pagination; t: OrderMessages };

export type AccountOrderViewProps = { params: Promise<{ orderId: string }> };

export type OrderDataProps = AccountOrderViewProps & { t: OrderMessages };
