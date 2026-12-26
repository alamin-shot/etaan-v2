import type { Arrange, ArrangeText } from "@/types/admin/arrange";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { ProductPickerProps } from "@/types/components/shared/admin-product";

export type ArrangeFormProps = {
  saved: Arrange;
  canSave: boolean;
  picker: ProductPickerProps["t"];
  t: ArrangeText;
  ui: AdminUiText;
};
