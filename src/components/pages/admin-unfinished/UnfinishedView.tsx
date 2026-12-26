import { UnfinishedData } from "./UnfinishedData";
import { ModulePage } from "@/components/shared/admin";
import { ordersHref } from "@/lib/admin/orders/orders-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/orders/unfinished: who left the checkout, so staff can call.
export async function UnfinishedView({ searchParams }: SearchViewProps) {
  const { unfinished: t } = await getDictionary("adminDelivery");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      back={{ href: ordersHref({}), label: t.back }}
    >
      <UnfinishedData searchParams={searchParams} />
    </ModulePage>
  );
}
