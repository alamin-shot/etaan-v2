import { FlashActions } from "./FlashActions";
import { FlashSaleForm } from "./FlashSaleForm";
import { DiscountStatus } from "@/components/pages/admin-discounts/DiscountStatus";
import { EditorTitle } from "@/components/shared/admin/EditorTitle";
import { calendarLabels } from "@/lib/admin/calendar-labels";
import {
  flashSaleHref,
  flashSalesHref,
} from "@/lib/admin/discounts/discounts-href";
import {
  emptyFlashSaleForm,
  toFlashSaleForm,
} from "@/lib/admin/discounts/flash-sale-form";
import { promoParts } from "@/lib/admin/discounts/promo-parts";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { flashSaleSchema } from "@/validations/api/admin/flash-sale-schemas";
import type { DiscountEditorViewProps } from "@/types/components/pages/admin-discount";

// A new flash sale, or one that exists (BACKEND-ADMIN §8).
export async function FlashSaleEditorView({ params }: DiscountEditorViewProps) {
  const id = params ? (await params).id : null;
  const [staff, admin, t, promo, result] = await Promise.all([
    requirePermission(
      id ? "promotions.view" : "promotions.create",
      id ? flashSaleHref(id) : "/admin/discounts/flash-sales/new",
    ),
    getDictionary("admin"),
    getDictionary("adminDiscounts"),
    promoParts(),
    id
      ? staffData(
          { method: "GET", path: `/admin/flash-sales/${id}` },
          flashSaleSchema,
        )
      : null,
  ]);
  const saved = result && pageData(result, "Flash sale");
  const s = t.sales;
  const ui = uiText(admin);
  const can = (action: string) =>
    staff.permissions.some((code) => code === `promotions.${action}`);
  const ended = saved?.status === "ended";
  return (
    <div className="flex max-w-3xl flex-col gap-5">
      <EditorTitle
        backHref={flashSalesHref()}
        backLabel={s.back}
        title={saved?.title ?? s.newHeading}
      >
        {saved ? (
          <DiscountStatus
            status={saved.status}
            label={s.status[saved.status]}
          />
        ) : null}
      </EditorTitle>
      {saved ? (
        <FlashActions
          saved={saved}
          can={{ edit: can("edit"), delete: can("delete") }}
          t={t}
          ui={ui}
        />
      ) : null}
      <FlashSaleForm
        key={saved?.status ?? "new"}
        saved={saved}
        initial={
          saved
            ? toFlashSaleForm(saved, promo !== null)
            : emptyFlashSaleForm(promo !== null)
        }
        promo={promo}
        canSave={!ended && can(saved ? "edit" : "create")}
        calendar={calendarLabels(admin)}
        picker={admin.picker}
        t={t}
        ui={ui}
      />
    </div>
  );
}
