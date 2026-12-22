"use client";

import { Button } from "@/components/ui/button";
import { usePrintPage } from "@/hooks/common/use-print-page";
import type { PrintButtonProps } from "@/types/components/pages/admin-order-print";

export function PrintButton({ label }: PrintButtonProps) {
  return (
    <Button size="sm" onClick={usePrintPage()}>
      {label}
    </Button>
  );
}
