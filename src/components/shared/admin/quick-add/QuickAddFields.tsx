import { ColourField, SelectField, TextField } from "@/components/shared/form";
import { QUICK_ADD_LIMITS as MAX } from "@/constants/admin/quick-add";
import type { QuickAddFieldsProps } from "@/types/admin/quick-add";

// The name, and what this kind can't do without.
export function QuickAddFields({ setup }: QuickAddFieldsProps) {
  const { kind, groups, sizeSets, t } = setup;
  return (
    <>
      <TextField
        name="name"
        label={t.name}
        autoComplete="off"
        maxLength={MAX.name}
        required
      />
      {kind === "supplier" || kind === "courier" ? (
        <TextField
          name="phone"
          label={t.phone}
          inputMode="tel"
          autoComplete="off"
          maxLength={MAX.phone}
        />
      ) : null}
      {kind === "colour" ? (
        <ColourField name="swatch" label={t.swatch} />
      ) : null}
      {kind === "category" ? (
        <>
          <SelectField
            name="parentId"
            label={t.group}
            placeholder={t.choose}
            options={groups}
            required
          />
          <SelectField
            name="sizeSet"
            label={t.sizeSet}
            placeholder={t.choose}
            options={sizeSets}
            required
          />
        </>
      ) : null}
      <p className="text-xs text-fg-muted">{t.kinds[kind].hint}</p>
    </>
  );
}
