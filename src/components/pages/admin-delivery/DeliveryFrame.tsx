import { ModuleTabs } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { DeliveryFrameProps } from "@/types/components/pages/admin-delivery";

// Couriers and parcels: two tabs of one part.
export async function DeliveryFrame({ value, children }: DeliveryFrameProps) {
  const { heading, subtitle, tabs } = await getDictionary("adminDelivery");
  return (
    <ModuleTabs
      title={heading}
      description={subtitle}
      label={tabs.label}
      value={value}
      items={[
        { id: "couriers", label: tabs.couriers, href: "/admin/delivery" },
        { id: "parcels", label: tabs.parcels, href: "/admin/delivery/parcels" },
      ]}
    >
      {children}
    </ModuleTabs>
  );
}
