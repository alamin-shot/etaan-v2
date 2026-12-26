import { NewButton } from "@/components/shared/admin/NewButton";
import { Button } from "@/components/ui/button";
import { stockHistoryHref } from "@/lib/admin/purchasing/purchasing-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// To the history and the count sheet (plan 25 M).
export async function StockLinks() {
  const { history, count } = await getDictionary("adminPurchasing");
  return (
    <>
      <Button
        href={stockHistoryHref()}
        prefetch={false}
        variant="outline"
        size="sm"
      >
        {history.open}
      </Button>
      <NewButton
        href="/admin/stock/count"
        label={count.open}
        permission="inventory.edit"
      />
    </>
  );
}
