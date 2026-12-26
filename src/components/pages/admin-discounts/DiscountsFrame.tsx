import { ModulePage } from "@/components/shared/admin";
import { TabLinks } from "@/components/ui/tabs";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { DiscountsFrameProps } from "@/types/components/pages/admin-discount";

// Discount codes and flash sales: two tabs of one part.
export async function DiscountsFrame({
  value,
  actions,
  children,
}: DiscountsFrameProps) {
  const t = await getDictionary("adminDiscounts");
  return (
    <ModulePage title={t.heading} description={t.subtitle} actions={actions}>
      <TabLinks
        label={t.tabs.label}
        value={value}
        items={[
          { id: "codes", label: t.tabs.codes, href: "/admin/discounts" },
          {
            id: "sales",
            label: t.tabs.sales,
            href: "/admin/discounts/flash-sales",
          },
        ]}
      />
      {children}
    </ModulePage>
  );
}
