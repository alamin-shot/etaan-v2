"use client";

import { PaletteResults } from "./PaletteResults";
import { Modal } from "@/components/ui/modal";
import { useCommandPalette } from "@/hooks/admin/palette/use-command-palette";
import type { CommandPaletteProps } from "@/types/components/shared/admin";

// ⌘K / Ctrl+K (plan 16 §7): a dialog with a combobox over the pages this role may open,
// and the orders and products it may see.
export function CommandPalette({ t, items, closeLabel }: CommandPaletteProps) {
  // Destructured: the result holds the input ref, which must not be read as a value in render.
  const { open, close, inputRef, query, results, activeIndex, listId, ...on } =
    useCommandPalette(items, t);
  return (
    <Modal
      open={open}
      onClose={close}
      title={t.palette.label}
      closeLabel={closeLabel}
    >
      <div className="flex flex-col gap-3">
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={listId}
          aria-activedescendant={
            results.length > 0 ? on.optionId(activeIndex) : undefined
          }
          aria-autocomplete="list"
          aria-label={t.palette.label}
          placeholder={t.palette.placeholder}
          value={query}
          onChange={(event) => on.onQuery(event.target.value)}
          onKeyDown={on.onKeyDown}
          className="w-full rounded-control border border-border-strong bg-bg px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-focus"
        />
        <PaletteResults
          t={t}
          listId={listId}
          items={results}
          status={on.status}
          activeIndex={activeIndex}
          optionId={on.optionId}
          onPick={on.pick}
          query={query}
        />
        <p className="text-xs text-fg-muted">{t.palette.hint}</p>
      </div>
    </Modal>
  );
}
