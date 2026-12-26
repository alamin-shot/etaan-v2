"use client";

import {
  CheckboxField,
  ColourField,
  TextField,
} from "@/components/shared/form";
import { CHOICE_LIMITS } from "@/constants/admin/lists";
import { fill } from "@/lib/text/fill";
import type { ListEntryProps } from "@/types/components/pages/admin-lists";

// Name, colour or sizes, and whether it can still be chosen.
export function ListEntry({ path, uses, kind, t }: ListEntryProps) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          name={`${path}.name`}
          label={t.name}
          maxLength={CHOICE_LIMITS.name}
          autoComplete="off"
          required
        />
        {kind === "colours" ? (
          <ColourField name={`${path}.swatch`} label={t.swatch} />
        ) : null}
        {kind === "size-sets" ? (
          <TextField
            name={`${path}.sizes`}
            label={t.sizes}
            hint={t.sizesHint}
            autoComplete="off"
            required
          />
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 text-xs text-fg-muted">
        <CheckboxField name={`${path}.shown`} label={t.shown} />
        {uses ? fill(t.uses, { count: String(uses) }) : null}
      </div>
    </>
  );
}
