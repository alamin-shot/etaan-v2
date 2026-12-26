import type { QuickCellProps } from "@/types/components/pages/admin-product-change-parts";

// A value in the list that can be changed right there. Its name says the value first.
export function QuickCell({ label, onOpen, children }: QuickCellProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="min-h-9 cursor-pointer rounded-control underline decoration-dotted underline-offset-4 hover:decoration-solid"
    >
      {children}
      <span className="sr-only">, {label}</span>
    </button>
  );
}
