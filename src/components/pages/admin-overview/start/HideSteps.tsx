"use client";

import { Button } from "@/components/ui/button";
import { useHideSteps } from "@/hooks/admin/overview/use-hide-steps";
import type { HideStepsProps } from "@/types/components/pages/admin-overview";

export function HideSteps({ label }: HideStepsProps) {
  const hide = useHideSteps();
  return (
    <Button size="sm" variant="ghost" onClick={hide}>
      {label}
    </Button>
  );
}
