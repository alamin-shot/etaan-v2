import { PrintButton } from "./PrintButton";
import { Button } from "@/components/ui/button";
import type { PrintBarProps } from "@/types/components/shared/admin-print";

// Above the sheets, never on paper: the way back and the print button.
export function PrintBar({ backHref, backLabel, print }: PrintBarProps) {
  return (
    <div className="flex justify-between gap-3 print:hidden">
      <Button href={backHref} prefetch={false} variant="ghost" size="sm">
        {backLabel}
      </Button>
      {print ? <PrintButton label={print} /> : null}
    </div>
  );
}
