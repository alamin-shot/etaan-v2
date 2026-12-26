"use client";

import { CustomerFound } from "./CustomerFound";
import { AddressFields } from "@/components/features/address";
import { DraftNotice } from "@/components/shared/admin/DraftNotice";
import { EditorForm, FieldCard } from "@/components/shared/admin/editor";
import { OrderItemsFields } from "@/components/shared/admin/order-form";
import {
  CheckboxField,
  SelectField,
  TextareaField,
} from "@/components/shared/form";
import { ORDER_DESK_LIMITS, STAFF_SOURCES } from "@/constants/admin/order-desk";
import { useOrderNew } from "@/hooks/admin/order-desk/use-order-new";
import type { OrderNewFormProps } from "@/types/components/pages/admin-order-desk";

// Items and total on the left, who and where on the right; one button creates the order.
export function OrderNewForm(props: OrderNewFormProps) {
  const { colours, picker, prefilled, canConfirm, rules, t, tOrders, ui } =
    props;
  const { editor, districts, draft } = useOrderNew(props);
  const f = t.form;
  return (
    <div className="flex flex-col gap-4">
      {draft.found && !prefilled ? (
        <DraftNotice
          onRestore={draft.restore}
          onDiscard={draft.forget}
          t={t.draft}
        />
      ) : null}
      <EditorForm editor={editor} isNew canSave ui={ui}>
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
          <FieldCard title={t.items.heading} description={t.items.description}>
            <OrderItemsFields
              colours={colours}
              picker={picker}
              t={t}
              tOrders={tOrders}
            />
          </FieldCard>
          <div className="flex min-w-0 flex-col gap-6">
            <FieldCard
              title={t.customer.heading}
              description={t.customer.description}
            >
              <CustomerFound t={t.customer} />
              <AddressFields t={rules.checkout} districts={districts} />
            </FieldCard>
            <FieldCard title={f.details}>
              <SelectField
                name="source"
                label={t.source.label}
                placeholder={t.source.placeholder}
                options={STAFF_SOURCES.map((value) => ({
                  value,
                  label: t.source[value],
                }))}
              />
              <TextareaField
                name="staffNote"
                label={f.note}
                hint={f.noteHint}
                rows={2}
                maxLength={ORDER_DESK_LIMITS.note}
              />
              {canConfirm ? (
                <CheckboxField name="confirmed" label={f.confirmed} />
              ) : null}
            </FieldCard>
          </div>
        </div>
      </EditorForm>
    </div>
  );
}
