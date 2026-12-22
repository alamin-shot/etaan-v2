import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { CartEmptyProps } from "@/types/components/features/cart";

// Empty bag: what it is for and the next step.
export function CartEmpty({ labels, onClose }: CartEmptyProps) {
  return (
    <div className="flex flex-col items-center gap-4 px-4 py-12 text-center">
      <Icon name="bag" size={24} />
      <p className="text-base">{labels.empty}</p>
      {onClose ? (
        <Button variant="secondary" onClick={onClose}>
          {labels.continueShopping}
        </Button>
      ) : (
        <Button variant="secondary" href="/">
          {labels.continueShopping}
        </Button>
      )}
    </div>
  );
}
