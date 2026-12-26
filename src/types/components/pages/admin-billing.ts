import type { ReactNode } from "react";
import type { ListTools } from "@/types/admin/list-tools";

import type {
  BillingSummary,
  InvoiceList,
  InvoiceQuery,
  PaymentList,
  PaymentQuery,
  PaymentRow,
  Payout,
  PayoutList,
  PayoutParcel,
  PayoutQuery,
  PayoutRow,
} from "@/types/api/admin/billing";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { CalendarLabels } from "@/types/components/ui/calendar";
import type { AdminMessages } from "@/types/forms/admin";
import type { BillingText } from "@/types/forms/admin-billing";

export type BillingFrameProps = {
  value: "overview" | "payments" | "payouts" | "invoices";
  actions?: ReactNode;
  skeleton?: ReactNode;
  children: ReactNode;
};

type ListTexts = { admin: AdminMessages; t: BillingText };

export type CourierDebtsProps = {
  couriers: BillingSummary["couriers"];
  canBook: boolean;
} & ListTexts;

export type PaymentsTableProps = {
  list: PaymentList;
  tools: ListTools | null;
  query: PaymentQuery;
} & ListTexts;
export type PaymentOrderProps = { row: PaymentRow; t: BillingText };

export type PayoutsTableProps = {
  list: PayoutList;
  tools: ListTools | null;
  query: PayoutQuery;
} & ListTexts;
export type PayoutStatusProps = {
  status: PayoutRow["status"];
  t: BillingText;
};

export type InvoicesTableProps = {
  list: InvoiceList;
  tools: ListTools | null;
  query: InvoiceQuery;
  canPrint: boolean;
} & ListTexts;

export type PrintInvoiceProps = {
  row: InvoiceList["items"][number];
  t: BillingText["invoices"];
};

export type PayoutFactsProps = {
  payout: Payout;
  t: BillingText;
  children?: ReactNode;
};

export type ExplainPayoutProps = Pick<Payout, "id" | "version"> & {
  t: BillingText;
  ui: AdminUiText;
};

export type PayoutParcelsProps = { payout: Payout } & ListTexts;

export type PayoutFormProps = {
  courier: string;
  parcels: PayoutParcel[];
  calendar: CalendarLabels;
  /** "YYYY-MM-DD". */
  today: string;
  t: BillingText;
  ui: AdminUiText;
};

export type PayoutSumProps = {
  parcels: PayoutParcel[];
  t: BillingText["payouts"]["sum"];
};
