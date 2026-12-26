import { PriceFields } from "./PriceFields";
import { QuickAdd } from "@/components/shared/admin/quick-add";
import { SelectField, TextField } from "@/components/shared/form";
import { CHANGE_KINDS, CHANGE_LIMITS } from "@/constants/admin/product-changes";
import type { ChangeFieldsProps } from "@/types/components/pages/admin-product-change-parts";

// What changes, by how much, and why.
export function ChangeFields(props: ChangeFieldsProps) {
  const { kind, unit, seasons, collections, addCollection, t } = props;
  const kinds = CHANGE_KINDS.filter(
    (one) =>
      (one !== "season" || seasons.length > 0) &&
      (one !== "collection" || collections.length > 0 || addCollection),
  );
  return (
    <>
      <SelectField
        name="kind"
        label={t.kind}
        placeholder={t.kindPlaceholder}
        options={kinds.map((value) => ({ value, label: t.kinds[value] }))}
      />
      {kind === "price" ? <PriceFields unit={unit} t={t} /> : null}
      {kind === "sale" ? (
        <TextField
          name="percent"
          label={t.salePercent}
          hint={t.saleHint}
          inputMode="numeric"
          autoComplete="off"
        />
      ) : null}
      {kind === "endSale" ? (
        <p className="text-sm text-fg-muted">{t.endSaleHint}</p>
      ) : null}
      {kind === "season" ? (
        <SelectField
          name="season"
          label={t.season}
          placeholder={t.seasonPlaceholder}
          options={seasons}
        />
      ) : null}
      {kind === "lowStock" ? (
        <TextField
          name="limit"
          label={t.limit}
          hint={t.limitHint}
          inputMode="numeric"
          autoComplete="off"
        />
      ) : null}
      {kind === "collection" ? (
        <SelectField
          name="collectionId"
          label={t.collection}
          placeholder={t.collectionPlaceholder}
          options={collections}
        />
      ) : null}
      {kind === "collection" && addCollection ? (
        <div>
          <QuickAdd
            setup={addCollection}
            productIds={props.ids}
            onAdded={props.onCollection}
          />
        </div>
      ) : null}
      <TextField
        name="reason"
        label={t.reason}
        hint={t.reasonHint}
        autoComplete="off"
        maxLength={CHANGE_LIMITS.reason}
      />
    </>
  );
}
