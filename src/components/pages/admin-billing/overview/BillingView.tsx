import { BillingData } from "./BillingData";
import { BillingFrame } from "@/components/pages/admin-billing/BillingFrame";

// /admin/billing: what is still to come in, and from whom.
export function BillingView() {
  return (
    <BillingFrame value="overview">
      <BillingData />
    </BillingFrame>
  );
}
