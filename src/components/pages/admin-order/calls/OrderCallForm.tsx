"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import {
  DateTimeField,
  SelectField,
  TextareaField,
} from "@/components/shared/form";
import { CALL_RESULTS, ORDER_DESK_LIMITS } from "@/constants/admin/order-desk";
import { useOrderCall } from "@/hooks/admin/order-desk/use-order-call";
import type { OrderCallFormProps } from "@/types/components/pages/admin-order-panels";

// One call: what happened, a time to try again, a note.
export function OrderCallForm(props: OrderCallFormProps) {
  const { state, later } = useOrderCall(props);
  const { calendar, canConfirm, ui } = props;
  const t = props.t.calls;
  const results = CALL_RESULTS.filter(
    (value) => canConfirm || value !== "confirmed",
  );
  return (
    <DialogForm
      state={state}
      label={t.save}
      title={t.save}
      submit={t.save}
      ui={ui}
    >
      <SelectField
        name="result"
        label={t.result}
        placeholder={t.placeholder}
        options={results.map((value) => ({ value, label: t[value] }))}
      />
      {later ? (
        <DateTimeField
          name="callAt"
          label={t.again}
          placeholder={t.date}
          timeLabel={t.time}
          calendar={calendar}
        />
      ) : null}
      <TextareaField
        name="note"
        label={t.note}
        rows={2}
        maxLength={ORDER_DESK_LIMITS.note}
      />
    </DialogForm>
  );
}
