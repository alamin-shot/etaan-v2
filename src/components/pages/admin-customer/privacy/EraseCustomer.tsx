"use client";

import { ConfirmAction } from "@/components/shared/admin/editor/ConfirmAction";
import { useGoTo } from "@/hooks/admin/common/use-go-to";
import { customersHref } from "@/lib/admin/customers/customers-href";
import { fill } from "@/lib/text/fill";
import type { PrivacyProps } from "@/types/admin/privacy";

const service = () => import("@/services/admin/customer-privacy");

// The person asks for it: everything personal is blanked, the books stay.
export function EraseCustomer({ customer, t, ui }: PrivacyProps) {
  const { id, name, version } = customer;
  const toList = useGoTo(customersHref({}));
  return (
    <ConfirmAction
      {...t.erase}
      title={fill(t.erase.title, { name })}
      variant="danger"
      work={async (key) => (await service()).eraseCustomer(id, version, key)}
      onDone={toList}
      problems={t.problems}
      ui={ui}
    />
  );
}
