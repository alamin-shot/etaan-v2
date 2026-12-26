import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { CONTENT_LIMITS, SECTION_TYPES } from "@/constants/admin/content";
import type { AddSectionProps } from "@/types/components/pages/admin-content";

// Choose a kind, then add it at the end.
export function AddSection({ state, t }: AddSectionProps) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Select
        name="new-section"
        label={t.add}
        placeholder={t.addPlaceholder}
        options={SECTION_TYPES.map((value) => ({
          value,
          label: t.types[value],
        }))}
        value={state.chosen}
        onChange={state.setChosen}
        className="w-full sm:w-72"
      />
      <Button
        type="button"
        variant="outline"
        disabled={
          !state.chosen || state.list.items.length >= CONTENT_LIMITS.sections
        }
        onClick={state.add}
      >
        {t.addButton}
      </Button>
    </div>
  );
}
