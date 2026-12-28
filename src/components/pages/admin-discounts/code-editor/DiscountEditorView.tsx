import { connection } from "next/server";

import { DiscountForm } from "./DiscountForm";
import { DiscountUsage } from "./DiscountUsage";
import { DiscountStatus } from "@/components/pages/admin-discounts/DiscountStatus";
import { EditorTitle } from "@/components/shared/admin/EditorTitle";
import { calendarLabels } from "@/lib/admin/calendar-labels";
import {
  emptyDiscountForm,
  promoFields,
  toDiscountForm,
} from "@/lib/admin/discounts/discount-form";
import {
  discountHref,
  discountsHref,
} from "@/lib/admin/discounts/discounts-href";
import { promoParts } from "@/lib/admin/discounts/promo-parts";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { discountSchema } from "@/validations/api/admin/discount-schemas";
import type { DiscountEditorViewProps } from "@/types/components/pages/admin-discount";

// A new code, or one that exists with what it did so far (BACKEND-ADMIN §7).
export async function DiscountEditorView({ params }: DiscountEditorViewProps) {
  await connection();
  const id = params ? (await params).id : null;
  const [staff, admin, t, promo, result] = await Promise.all([
    requirePermission(
      id ? "promotions.view" : "promotions.create",
      id ? discountHref(id) : "/admin/discounts/new",
    ),
    getDictionary("admin"),
    getDictionary("adminDiscounts"),
    promoParts(),
    id
      ? staffData(
          { method: "GET", path: `/admin/discounts/${id}` },
          discountSchema,
        )
      : null,
  ]);
  const saved = result && pageData(result, "Discount");
  const ui = uiText(admin);
  const can = (action: string) =>
    staff.permissions.some((code) => code === `promotions.${action}`);
  return (
    <div className="flex max-w-3xl flex-col gap-5">
      <EditorTitle
        backHref={discountsHref({})}
        backLabel={t.back}
        title={saved?.code ?? t.newHeading}
      >
        {saved ? (
          <DiscountStatus
            status={saved.status}
            label={t.status[saved.status]}
          />
        ) : null}
      </EditorTitle>
      {saved ? (
        <DiscountUsage saved={saved} canDelete={can("delete")} t={t} ui={ui} />
      ) : null}
      <DiscountForm
        saved={saved}
        initial={{
          ...(saved
            ? toDiscountForm(saved)
            : emptyDiscountForm(new Date().toISOString())),
          ...promoFields(
            saved,
            promo && promo.categories.map(({ value }) => value),
          ),
        }}
        promo={promo}
        canSave={can(saved ? "edit" : "create")}
        calendar={calendarLabels(admin)}
        t={t}
        ui={ui}
      />
    </div>
  );
}
