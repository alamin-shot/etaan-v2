import type { AdminProductDetail } from "@/types/api/admin/products";
import type { AdminMessages } from "@/types/forms/admin";

export type ProductEditorViewProps = { params?: Promise<{ id: string }> };

/** Under the editor of a saved product. */
export type SavedPanelsProps = {
  product: Pick<AdminProductDetail, "id" | "price">;
  permissions: readonly string[];
  admin: AdminMessages;
};
