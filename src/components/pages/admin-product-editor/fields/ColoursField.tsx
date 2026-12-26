"use client";

import { Panel } from "@/components/shared/admin/Panel";
import { QuickAdd } from "@/components/shared/admin/quick-add";
import { IconButton } from "@/components/ui/icon-button";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/select";
import { useColoursField } from "@/hooks/admin/products/use-colours-field";
import { fill } from "@/lib/text/fill";
import type { ColoursFieldProps } from "@/types/components/pages/admin-product-editor";

// The product's colours in shop order (D-262): the first is the main photo. Swatches are SVG
// fills (no inline style, §9.3).
export function ColoursField({ choices, addColour, t }: ColoursFieldProps) {
  const field = useColoursField(choices.colours);
  const f = t.fields;
  return (
    <Panel id="editor-colours" title={f.colours} description={f.coloursHint}>
      <ol className="flex flex-col divide-y divide-border">
        {field.chosen.map((colour, index) => (
          <li key={colour.value} className="flex items-center gap-3 px-5 py-1">
            <svg
              viewBox="0 0 20 20"
              width={20}
              height={20}
              aria-hidden="true"
              className="rounded-full border border-border"
            >
              <rect width="20" height="20" fill={colour.swatch} />
            </svg>
            <span className="me-auto text-sm">{colour.label}</span>
            <IconButton
              label={fill(f.moveUp, { colour: colour.label })}
              icon={<Icon name="chevron-up" />}
              variant="ghost"
              size="sm"
              disabled={index === 0}
              onClick={() => field.move(index, -1)}
            />
            <IconButton
              label={fill(f.moveDown, { colour: colour.label })}
              icon={<Icon name="chevron-down" />}
              variant="ghost"
              size="sm"
              disabled={index === field.chosen.length - 1}
              onClick={() => field.move(index, 1)}
            />
            <IconButton
              label={fill(f.remove, { colour: colour.label })}
              icon={<Icon name="close" />}
              variant="ghost"
              size="sm"
              onClick={() => field.remove(index)}
            />
          </li>
        ))}
      </ol>
      <Select
        label={f.addColour}
        placeholder={f.addColour}
        options={field.available}
        value=""
        onChange={field.add}
        disabled={field.full}
        error={field.error}
        className="w-full border-t border-border p-5"
      />
      {addColour && !field.full ? (
        <div className="px-5 pb-5">
          <QuickAdd
            setup={addColour}
            onAdded={({ value }) => field.add(value)}
          />
        </div>
      ) : null}
    </Panel>
  );
}
