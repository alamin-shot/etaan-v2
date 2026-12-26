import type { ListTools } from "@/types/admin/list-tools";
import type {
  Supplier,
  SupplierList,
  SupplierQuery,
  SupplierRow,
} from "@/types/api/admin/purchasing";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { AdminMessages } from "@/types/forms/admin";
import type {
  PurchasingText,
  SupplierFormValues,
} from "@/types/forms/admin-purchasing";

export type SuppliersTableProps = {
  list: SupplierList;
  query: SupplierQuery;
  tools: ListTools | null;
  admin: AdminMessages;
  t: PurchasingText;
};

export type SupplierStatusProps = Pick<SupplierRow, "active"> & {
  t: PurchasingText;
};

export type SupplierFormProps = {
  /** null: a new one. */
  supplier: Pick<Supplier, "id" | "version"> | null;
  initial: SupplierFormValues;
  canSave: boolean;
  t: PurchasingText;
  ui: AdminUiText;
};

export type SupplierFactsProps = {
  supplier: Supplier;
  admin: AdminMessages;
  t: PurchasingText;
};
