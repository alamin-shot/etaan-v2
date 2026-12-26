import { DISTRICTS } from "@/constants/geo/districts";
import { DIVISIONS } from "@/constants/geo/divisions";
import type { SelectOption } from "@/types/components/ui/menu";

export const DIVISION_OPTIONS: SelectOption[] = DIVISIONS.map(
  ({ code, name }) => ({ value: code, label: name }),
);

export const ALL_DISTRICT_OPTIONS: SelectOption[] = DISTRICTS.map(
  ({ code, name }) => ({ value: code, label: name }),
);

// The districts of one division; none until a division is chosen.
export const districtOptions = (division: string): SelectOption[] =>
  DISTRICTS.filter((item) => item.division === division).map(
    ({ code, name }) => ({ value: code, label: name }),
  );
