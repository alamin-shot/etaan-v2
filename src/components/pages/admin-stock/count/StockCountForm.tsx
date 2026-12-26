"use client";

import { CountField } from "./CountField";
import { CountSummary } from "./CountSummary";
import { FieldCard } from "@/components/shared/admin/editor/FieldCard";
import { SkuLines } from "@/components/shared/admin/product/SkuLines";
import { Form, FormAlert, TextareaField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { PURCHASE_LIMITS } from "@/constants/admin/purchasing";
import { useStockCount } from "@/hooks/admin/purchasing/use-stock-count";
import type { StockCountFormProps } from "@/types/components/pages/admin-stock-tools";

// Pick, count, compare, correct: one save for all differences.
export function StockCountForm(props: StockCountFormProps) {
  const { form, action, done, onSubmit } = useStockCount(props);
  const { colours, picker, t, ui } = props;
  const c = t.count;
  return (
    <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-6">
      {done ? <FormAlert tone="info">{done}</FormAlert> : null}
      <FieldCard title={c.items} description={c.hint}>
        <SkuLines colours={colours} picker={picker} t={t.form}>
          {(_, index, name) => <CountField index={index} name={name} t={c} />}
        </SkuLines>
      </FieldCard>
      <TextareaField
        name="note"
        label={c.note}
        rows={2}
        maxLength={PURCHASE_LIMITS.note}
      />
      <CountSummary t={c} />
      {action.error ? <FormAlert tone="error">{action.error}</FormAlert> : null}
      <Button
        type="submit"
        loading={action.pending}
        loadingLabel={ui.editor.saving}
        className="self-start"
      >
        {c.save}
      </Button>
    </Form>
  );
}
