import { PaletteRow } from "./PaletteRow";
import { fill } from "@/lib/text/fill";
import type { PaletteResultsProps } from "@/types/components/shared/admin";

const GROUPS = ["pages", "orders", "products"] as const;

// The palette's listbox, one group per kind; the highlighted row follows the arrow keys
// (aria-activedescendant). Below it: searching, nothing found, or a failed search.
export function PaletteResults({
  t: { palette: t },
  listId,
  items,
  status,
  activeIndex,
  optionId,
  onPick,
  query,
}: PaletteResultsProps) {
  const heading = {
    pages: t.groupPages,
    orders: t.groupOrders,
    products: t.groupProducts,
  };
  const rows = items.map((item, index) => ({ item, index }));
  const message = {
    idle: items.length ? "" : fill(t.empty, { query }),
    done: items.length ? "" : fill(t.empty, { query }),
    searching: t.searching,
    failed: t.failed,
  }[status];
  return (
    <div className="flex max-h-[50dvh] flex-col gap-3 overflow-y-auto">
      {items.length ? (
        <div id={listId} role="listbox" aria-label={t.label}>
          {GROUPS.filter((group) => items.some((i) => i.group === group)).map(
            (group) => (
              <div key={group} role="group" aria-label={heading[group]}>
                <p
                  aria-hidden="true"
                  className="px-3 pt-2 pb-1 text-xs font-medium text-fg-muted"
                >
                  {heading[group]}
                </p>
                {rows
                  .filter(({ item }) => item.group === group)
                  .map(({ item, index }) => (
                    <PaletteRow
                      key={item.id}
                      item={item}
                      id={optionId(index)}
                      active={index === activeIndex}
                      onPick={onPick}
                    />
                  ))}
              </div>
            ),
          )}
        </div>
      ) : null}
      <p
        role="status"
        className="px-3 text-center text-sm text-fg-muted empty:hidden"
      >
        {message}
      </p>
    </div>
  );
}
