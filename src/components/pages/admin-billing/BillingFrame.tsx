import { ModuleTabs } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { BillingFrameProps } from "@/types/components/pages/admin-billing";

// Overview, payments, payouts and invoices: four tabs of one part.
export async function BillingFrame({
  value,
  children,
  ...page
}: BillingFrameProps) {
  const { heading, subtitle, tabs } = await getDictionary("adminBilling");
  return (
    <ModuleTabs
      title={heading}
      description={subtitle}
      label={tabs.label}
      value={value}
      items={[
        { id: "overview", label: tabs.overview, href: "/admin/billing" },
        {
          id: "payments",
          label: tabs.payments,
          href: "/admin/billing/payments",
        },
        { id: "payouts", label: tabs.payouts, href: "/admin/billing/payouts" },
        {
          id: "invoices",
          label: tabs.invoices,
          href: "/admin/billing/invoices",
        },
      ]}
      {...page}
    >
      {children}
    </ModuleTabs>
  );
}
