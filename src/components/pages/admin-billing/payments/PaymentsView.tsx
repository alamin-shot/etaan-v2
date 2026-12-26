import { PaymentsData } from "./PaymentsData";
import { BillingFrame } from "@/components/pages/admin-billing/BillingFrame";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/billing/payments: all money in and out, newest first.
export function PaymentsView({ searchParams }: SearchViewProps) {
  return (
    <BillingFrame value="payments">
      <PaymentsData searchParams={searchParams} />
    </BillingFrame>
  );
}
