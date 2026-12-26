import { FieldCard } from "@/components/shared/admin/editor";
import { CheckboxField, DateTimeField } from "@/components/shared/form";
import type { DiscountFieldsProps } from "@/types/components/pages/admin-discount";

// From when to when, and the switch.
export function DiscountTimes({ calendar, t }: DiscountFieldsProps) {
  const f = t.fields;
  const common = { placeholder: f.date, timeLabel: f.time, calendar };
  return (
    <FieldCard title={t.sections.time}>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <DateTimeField name="startsAt" label={f.starts} {...common} />
        <DateTimeField
          name="endsAt"
          label={f.ends}
          hint={f.endsHint}
          clear={f.clear}
          {...common}
        />
      </div>
      <CheckboxField name="active" label={f.active} />
    </FieldCard>
  );
}
