import { Button } from "@/components/ui/button";
import type { OrderHelpProps } from "@/types/components/features/orders";

// Unknown order, or someone else's: the same words for both.
export function OrderNotHere({ t }: OrderHelpProps) {
  return (
    <>
      <p>{t.notHereText}</p>
      <Button href="/" variant="outline" className="self-start">
        {t.continueShopping}
      </Button>
    </>
  );
}
