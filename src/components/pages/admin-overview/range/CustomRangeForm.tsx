"use client";

import { Form } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { todayInDhaka } from "@/lib/date/iso-date";
import type { CustomRangeFormProps } from "@/types/components/pages/admin-overview";

// From / To with our DatePicker, then "Apply" (one URL change for both dates).
export function CustomRangeForm({ t, form, onApply }: CustomRangeFormProps) {
  const [from, to] = form.watch(["from", "to"]);
  const { errors } = form.formState;
  const labels = {
    previousMonth: t.rangePrevMonth,
    nextMonth: t.rangeNextMonth,
  };
  const set = (field: "from" | "to") => (iso: string) =>
    form.setValue(field, iso, { shouldValidate: form.formState.isSubmitted });
  return (
    <Form
      form={form}
      onSubmit={onApply}
      className="flex flex-wrap items-end gap-3"
    >
      <DatePicker
        label={t.rangeFrom}
        placeholder={t.rangePlaceholder}
        value={from || undefined}
        onChange={set("from")}
        max={todayInDhaka()}
        labels={labels}
        error={errors.from?.message}
      />
      <DatePicker
        label={t.rangeTo}
        placeholder={t.rangePlaceholder}
        value={to || undefined}
        onChange={set("to")}
        max={todayInDhaka()}
        labels={labels}
        error={errors.to?.message}
      />
      <Button type="submit" variant="outline">
        {t.rangeApply}
      </Button>
    </Form>
  );
}
