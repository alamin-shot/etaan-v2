import { cn } from "@/lib/cn";
import type { TableFrameProps } from "@/types/components/shared/admin-data-table";

// The look of every admin table: a rounded card that scrolls sideways when it must, cell padding
// per row density, and a caption for screen readers.
export function TableFrame({
  caption,
  density = "comfortable",
  className,
  children,
}: TableFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-x-auto rounded-card border border-border bg-bg shadow-sm",
        className,
      )}
    >
      <table
        className={cn(
          "w-full border-collapse text-left text-sm",
          "[&_tbody_th]:px-4 [&_td]:px-4 [&_thead_th]:px-4 [&_thead_th]:py-3",
          density === "compact"
            ? "[&_tbody_th]:py-1.5 [&_td]:py-1.5"
            : "[&_tbody_th]:py-3 [&_td]:py-3",
        )}
      >
        <caption className="sr-only">{caption}</caption>
        {children}
      </table>
    </div>
  );
}
