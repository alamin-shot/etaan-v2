"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { useAddCategory } from "@/hooks/admin/discounts/use-add-category";
import type { AddCategoryProps } from "@/types/components/pages/admin-flash-sale";

// Every product of a category at once; single ones can be removed afterwards (plan 27).
export function AddCategory({ categories, t }: AddCategoryProps) {
  const state = useAddCategory(t);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-end gap-3">
        <Select
          label={t.category}
          placeholder={t.chooseCategory}
          options={categories}
          value={state.category}
          onChange={state.setCategory}
          className="w-72 max-w-full"
        />
        <Button
          type="button"
          variant="outline"
          disabled={!state.category}
          loading={state.busy}
          onClick={state.add}
        >
          {t.addCategory}
        </Button>
      </div>
      <p role="status" className="text-sm text-fg-muted">
        {state.message}
      </p>
    </div>
  );
}
