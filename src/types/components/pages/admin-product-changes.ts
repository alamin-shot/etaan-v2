import type {
  ChangeEntry,
  ProductChangesText,
} from "@/types/admin/product-changes";
import type { AdminMessages } from "@/types/forms/admin";

export type ProductChangesTableProps = {
  items: ChangeEntry[];
  admin: AdminMessages;
  t: ProductChangesText;
};

export type ChangeBackButtonProps = {
  id: string;
  name: string;
  /** When it didn't work and there is no better sentence. */
  failed: string;
  t: ProductChangesText;
};
