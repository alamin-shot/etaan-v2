import { FieldCard } from "@/components/shared/admin/editor/FieldCard";
import { MoneyField, TextField } from "@/components/shared/form";
import type { ZoneFieldsProps } from "@/types/components/pages/admin-settings";

// One delivery zone: name, fee, days.
export function ZoneFields({ index, id, t }: ZoneFieldsProps) {
  const name = (field: string) => `zones.${index}.${field}`;
  return (
    <FieldCard title={t.zones[id]} description={t.zoneDescription}>
      <TextField name={name("name")} label={t.name} required />
      <MoneyField name={name("fee")} label={t.fee} required />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          name={name("min")}
          label={t.min}
          inputMode="numeric"
          required
        />
        <TextField
          name={name("max")}
          label={t.max}
          inputMode="numeric"
          required
        />
      </div>
    </FieldCard>
  );
}
