import { FormDialog } from "@/components/shared/admin/editor/FormDialog";
import { MoneyField, SelectField } from "@/components/shared/form";
import { PRODUCT_STATUSES } from "@/constants/catalog/product-status";
import { useQuickEdit } from "@/hooks/admin/products/use-quick-edit";
import { uiText } from "@/lib/admin/ui-text";
import { fill } from "@/lib/text/fill";
import type { QuickEditDialogProps } from "@/types/components/pages/admin-product-change-parts";

// Price, old price, status and category without opening the product.
export function QuickEditDialog({
  row,
  categories,
  setup,
  onClose,
  t: admin,
}: QuickEditDialogProps) {
  const t = setup.t.quick;
  const ui = uiText(admin);
  const edit = useQuickEdit({ row, onClose, t, ui });
  return (
    <FormDialog
      open
      onClose={onClose}
      title={fill(t.title, { name: row.name })}
      submit={t.save}
      ui={ui}
      {...edit}
    >
      <MoneyField name="price" label={t.priceField} />
      <MoneyField
        name="compareAtPrice"
        label={t.oldPrice}
        hint={t.oldPriceHint}
      />
      <SelectField
        name="status"
        label={t.status}
        placeholder={t.status}
        options={PRODUCT_STATUSES.map((value) => ({
          value,
          label: admin.productStatus[value],
        }))}
      />
      <SelectField
        name="categoryId"
        label={t.category}
        placeholder={t.category}
        options={categories}
      />
    </FormDialog>
  );
}
