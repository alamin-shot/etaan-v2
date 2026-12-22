import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import type { BagLoadFailedProps } from "@/types/components/pages/cart";

// The bag could not be read: say so and offer to try again.
export function BagLoadFailed({ labels, onRetry }: BagLoadFailedProps) {
  return (
    <div className="flex flex-col items-start gap-4">
      <FormAlert tone="error">{labels.loadFailed}</FormAlert>
      <Button variant="outline" onClick={onRetry}>
        {labels.retry}
      </Button>
    </div>
  );
}
