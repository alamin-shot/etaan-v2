import { SelectField } from "@/components/shared/form";
import { DIVISION_OPTIONS } from "@/lib/geo/region-options";
import type { RegionFieldsProps } from "@/types/components/features/address";

// Division, then its districts (D-081); the district decides the delivery fee on the server.
export function RegionFields({ t, districts }: RegionFieldsProps) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-4 @md:grid-cols-2">
        <SelectField
          name="divisionCode"
          label={t.division}
          placeholder={t.divisionPlaceholder}
          options={DIVISION_OPTIONS}
        />
        <SelectField
          name="districtCode"
          label={t.district}
          placeholder={t.districtPlaceholder}
          options={districts}
          disabled={districts.length === 0}
        />
      </div>
    </div>
  );
}
