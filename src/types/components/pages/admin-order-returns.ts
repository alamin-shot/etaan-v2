import type { Disclosure } from "@/types/hooks/overlay";
import type { AdminOrder } from "@/types/api/admin/orders";
import type { Returnable } from "@/types/api/admin/returns";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { ReturnsText } from "@/types/forms/admin-return";

/** One order line that may come back. */
export type ReturnLineChoice = Pick<
  AdminOrder["lines"][number],
  "product" | "colour" | "size" | "skuId"
> &
  Returnable["lines"][number];

export type ReturnFormProps = {
  order: { id: string; number: string };
  lines: ReturnLineChoice[];
  /** The shop's colour names, for the exchange choices. */
  colours: FilterOption[];
  reasons: FilterOption[];
  t: ReturnsText;
  ui: AdminUiText;
};

export type ReturnFormDrawerProps = ReturnFormProps &
  Pick<Disclosure, "open" | "onClose">;

export type ReturnLineFieldsProps = {
  line: ReturnLineChoice;
  index: number;
  colours: FilterOption[];
  reasons: FilterOption[];
  t: ReturnsText;
};

export type ExchangeFieldProps = ReturnLineFieldsProps;

export type OrderReturnsProps = {
  order: Pick<AdminOrder, "id" | "number" | "lines">;
  canEdit: boolean;
};
