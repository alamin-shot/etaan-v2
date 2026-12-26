import type { ListTools } from "@/types/admin/list-tools";
import type { QuickAddSetup } from "@/types/admin/quick-add";
import type {
  Purchase,
  PurchaseList,
  PurchaseQuery,
  PurchaseRow,
} from "@/types/api/admin/purchasing";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { CalendarLabels } from "@/types/components/ui/calendar";
import type { AdminMessages } from "@/types/forms/admin";
import type {
  PurchaseFormValues,
  PurchasingText,
} from "@/types/forms/admin-purchasing";

export type PurchaseStatusProps = {
  status: PurchaseRow["status"];
  t: PurchasingText;
};

export type PurchasesTableProps = {
  rows: PurchaseRow[];
  /** Leave out for the last few of one supplier. */
  list?: {
    list: PurchaseList;
    query: PurchaseQuery;
    tools: ListTools | null;
  };
  admin: AdminMessages;
  t: PurchasingText;
};

export type PurchaseFormProps = {
  /** null: a new one. */
  purchase: Pick<Purchase, "id" | "version"> | null;
  initial: PurchaseFormValues;
  canSave: boolean;
  info?: string;
  suppliers: FilterOption[];
  addSupplier: QuickAddSetup | null;
  colours: FilterOption[];
  picker: AdminMessages["picker"];
  calendar: CalendarLabels;
  t: PurchasingText;
  ui: AdminUiText;
};

export type PurchaseFieldsProps = Pick<
  PurchaseFormProps,
  "colours" | "picker" | "t"
>;

export type PurchaseDetailsProps = Pick<
  PurchaseFormProps,
  "suppliers" | "addSupplier" | "calendar" | "t"
>;

export type PurchaseStepsProps = {
  purchase: Pick<Purchase, "id" | "version" | "pieces">;
  t: PurchasingText;
  ui: AdminUiText;
};
