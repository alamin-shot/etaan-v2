import { Icon } from "@/components/ui/icon";
import type { FacetPanelProps } from "@/types/components/shared/listing-filters";

// One facet row (reference §17.1): "+" title; opened, it grows bold with "–" and its values show
// below. The drawer hides the other rows while one is open (drill-in).
export function FacetPanel({
  title,
  open,
  onToggle,
  children,
}: FacetPanelProps) {
  return (
    <section className="border-b border-border">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          onClick={onToggle}
          className="flex min-h-13 w-full items-center justify-between gap-3 text-left text-sm caps aria-expanded:text-lg aria-expanded:font-bold"
        >
          {title}
          <Icon name={open ? "minus" : "plus"} size={20} />
        </button>
      </h3>
      {open ? <div className="pb-6">{children}</div> : null}
    </section>
  );
}
