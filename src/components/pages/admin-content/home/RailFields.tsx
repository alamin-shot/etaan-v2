import { SelectField, TextField } from "@/components/shared/form";
import type { SectionFieldsProps } from "@/types/components/pages/admin-content";

// Which products a row shows: from where, in which order, how many.
export function RailFields(props: SectionFieldsProps) {
  const { path, t, categories, collections, sorts } = props;
  const f = t.home.fields;
  return (
    <div className="grid items-start gap-5 md:grid-cols-3">
      <SelectField
        name={`${path}.category`}
        label={f.category}
        placeholder={f.allCategories}
        options={[{ value: "", label: f.allCategories }, ...categories]}
      />
      <SelectField
        name={`${path}.sort`}
        label={f.sort}
        placeholder={f.sort}
        options={sorts}
      />
      <TextField
        name={`${path}.pageSize`}
        label={f.count}
        inputMode="numeric"
        autoComplete="off"
        maxLength={2}
        required
      />
      {collections.length ? (
        <SelectField
          name={`${path}.collection`}
          label={f.collection}
          hint={f.collectionHint}
          placeholder={f.noCollection}
          options={[{ value: "", label: f.noCollection }, ...collections]}
        />
      ) : null}
    </div>
  );
}
