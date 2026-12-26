import { Icon } from "@/components/ui/icon";
import type { SortTextProps } from "@/types/components/shared/admin-data-table";

// A heading that sorts, and the arrow that shows the order.
export function SortText({ header, sorted }: SortTextProps) {
  return (
    <>
      {header}
      <Icon
        name={sorted === "desc" ? "chevron-down" : "chevron-up"}
        size={16}
        className={sorted ? undefined : "opacity-30"}
      />
    </>
  );
}
