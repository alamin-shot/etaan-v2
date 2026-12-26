import { MoneyField, SelectField, TextField } from "@/components/shared/form";
import {
  CHANGE_DIRECTIONS,
  CHANGE_UNITS,
} from "@/constants/admin/product-changes";
import type { ChangeFieldsProps } from "@/types/components/pages/admin-product-change-parts";

// "Down 10 percent", "Up ৳50".
export function PriceFields({
  unit,
  t,
}: Pick<ChangeFieldsProps, "unit" | "t">) {
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <SelectField
          name="direction"
          label={t.direction}
          placeholder={t.direction}
          options={CHANGE_DIRECTIONS.map((value) => ({
            value,
            label: t.directions[value],
          }))}
        />
        <SelectField
          name="unit"
          label={t.unit}
          placeholder={t.unit}
          options={CHANGE_UNITS.map((value) => ({
            value,
            label: t.units[value],
          }))}
        />
      </div>
      {unit === "percent" ? (
        <TextField
          name="percent"
          label={t.percent}
          hint={t.rounding}
          inputMode="numeric"
          autoComplete="off"
        />
      ) : (
        <MoneyField name="amount" label={t.amount} hint={t.rounding} />
      )}
    </>
  );
}
