import { Suspense } from "react";

import { CustomersActions } from "./CustomersActions";
import { CustomersData } from "./CustomersData";
import { ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { CustomersViewProps } from "@/types/components/pages/admin-customer";

// /admin/customers: who ordered, how often, and who refused parcels.
export async function CustomersView({ searchParams }: CustomersViewProps) {
  const t = await getDictionary("adminCustomers");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      actions={
        <Suspense>
          <CustomersActions searchParams={searchParams} />
        </Suspense>
      }
    >
      <CustomersData searchParams={searchParams} />
    </ModulePage>
  );
}
