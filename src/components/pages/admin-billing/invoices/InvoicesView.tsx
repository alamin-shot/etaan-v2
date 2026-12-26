import { InvoicesData } from "./InvoicesData";
import { BillingFrame } from "@/components/pages/admin-billing/BillingFrame";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/billing/invoices: one per confirmed order, by number.
export function InvoicesView({ searchParams }: SearchViewProps) {
  return (
    <BillingFrame value="invoices">
      <InvoicesData searchParams={searchParams} />
    </BillingFrame>
  );
}
