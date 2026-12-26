import { PurchaseForm } from "./PurchaseForm";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { emptyPurchase } from "@/lib/admin/purchasing/purchase-form";
import { purchaseNewHref } from "@/lib/admin/purchasing/purchasing-href";
import { purchaseTexts } from "@/lib/admin/purchasing/purchase-texts";
import { requirePermission } from "@/lib/admin/require-permission";
import { todayInDhaka } from "@/lib/date/iso-date";
import { purchaseQuerySchema } from "@/validations/api/admin/purchase-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

export async function PurchaseNewData({ searchParams }: SearchViewProps) {
  const { supplier } = parseListParams(purchaseQuerySchema, await searchParams);
  await requirePermission("purchases.create", purchaseNewHref(supplier));
  const texts = await purchaseTexts();
  return (
    <PurchaseForm
      purchase={null}
      initial={emptyPurchase(todayInDhaka(), supplier)}
      canSave
      {...texts}
    />
  );
}
