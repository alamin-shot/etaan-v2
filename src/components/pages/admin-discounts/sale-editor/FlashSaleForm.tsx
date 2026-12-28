"use client";

import { FlashItems } from "./FlashItems";
import { PromoBannerCard } from "@/components/pages/admin-discounts/PromoBannerCard";
import { EditorForm, FieldCard } from "@/components/shared/admin/editor";
import { DateTimeField, TextField } from "@/components/shared/form";
import { DISCOUNT_LIMITS } from "@/constants/admin/discounts";
import { useFlashSaleForm } from "@/hooks/admin/discounts/use-flash-sale-form";
import type { FlashSaleFormProps } from "@/types/components/pages/admin-flash-sale";

// Name, times, pieces per customer, and the products with their sale prices.
export function FlashSaleForm(props: FlashSaleFormProps) {
  const { saved, canSave, calendar, promo, t, ui } = props;
  const { editor, taken } = useFlashSaleForm(props);
  const { sections, fields: f } = t.sales;
  const time = {
    placeholder: t.fields.date,
    timeLabel: t.fields.time,
    calendar,
  };
  return (
    <EditorForm
      editor={editor}
      isNew={!saved}
      canSave={canSave}
      draft={{
        name: `sale-${saved?.id ?? "new"}`,
        version: saved?.version ?? 0,
      }}
      info={saved?.status === "ended" ? t.sales.ended : null}
      ui={ui}
    >
      <FieldCard title={sections.sale}>
        <TextField
          name="title"
          label={f.title}
          hint={f.titleHint}
          maxLength={DISCOUNT_LIMITS.title}
          required
        />
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <DateTimeField name="startsAt" label={t.fields.starts} {...time} />
          <DateTimeField name="endsAt" label={t.fields.ends} {...time} />
        </div>
        <TextField
          name="perCustomerLimit"
          label={f.limit}
          hint={f.limitHint}
          inputMode="numeric"
          autoComplete="off"
          required
          className="max-w-xs"
        />
      </FieldCard>
      <FlashItems
        taken={taken}
        categories={promo?.categories ?? []}
        picker={props.picker}
        t={t}
      />
      {promo ? (
        <PromoBannerCard
          title={t.sections.banner}
          hint={t.banner.saleHint}
          banner={promo.banner}
        />
      ) : null}
    </EditorForm>
  );
}
