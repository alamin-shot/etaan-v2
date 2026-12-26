import { PublishAt } from "./PublishAt";
import { SelectField } from "@/components/shared/form";
import { SelectWithAdd } from "@/components/shared/admin/quick-add/SelectWithAdd";
import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { Button } from "@/components/ui/button";
import { FieldCard } from "@/components/shared/admin/editor";
import { PRODUCT_STATUSES } from "@/constants/catalog/product-status";
import { calendarLabels } from "@/lib/admin/calendar-labels";
import type { BasicsPlaceProps } from "@/types/components/pages/admin-product-basics";

// Whether and where the shop shows it: status, category (and age group), and its page there.
export function BasicsPlace({
  options,
  addCategory,
  choices,
  none,
  shopHref,
  planned,
  t,
}: BasicsPlaceProps) {
  const f = t.productEditor.fields;
  return (
    <FieldCard title={t.productEditor.guide.cards.place}>
      <SelectField
        name="status"
        label={f.status}
        placeholder={f.status}
        options={PRODUCT_STATUSES.map((value) => ({
          value,
          label: t.productStatus[value],
        }))}
      />
      {planned ? (
        <PublishAt calendar={calendarLabels(t)} t={t.productEditor.publishAt} />
      ) : null}
      <SelectWithAdd
        name="categoryId"
        label={f.category}
        placeholder={f.category}
        options={options.editorCategories}
        add={addCategory}
        required
      />
      {choices.isJuniors ? (
        <SelectField
          name="ageGroup"
          label={f.ageGroup}
          placeholder={f.none}
          options={[none, ...options.ageGroups]}
          nullable
        />
      ) : null}
      {shopHref ? (
        <Button
          href={shopHref}
          prefetch={false}
          target="_blank"
          variant="outline"
          size="sm"
          iconRight={<AdminIcon name="external" size={16} />}
        >
          {t.productEditor.viewInShop}
        </Button>
      ) : null}
    </FieldCard>
  );
}
