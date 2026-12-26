import { SortText } from "./SortText";
import { fill } from "@/lib/text/fill";
import type { SortButtonProps } from "@/types/components/shared/admin-data-table";

// "Sort by …": in the table's headers and above the cards on a phone. The arrow shows the order.
export function SortButton({
  id,
  header,
  sorted,
  onSort,
  t,
  ...rest
}: SortButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onSort(id)}
      aria-label={fill(t.sortBy, { column: header })}
      className="inline-flex items-center gap-1 font-medium tracking-wide uppercase hover:text-fg focus-visible:outline-2 focus-visible:outline-focus"
      {...rest}
    >
      <SortText header={header} sorted={sorted} />
    </button>
  );
}
