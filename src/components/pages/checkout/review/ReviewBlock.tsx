import { Button } from "@/components/ui/button";
import { checkoutHref } from "@/lib/checkout/checkout-href";
import type { ReviewBlockProps } from "@/types/components/pages/checkout";

// One part of the review with a link back to its screen.
export function ReviewBlock(props: ReviewBlockProps) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border pb-6">
      <div className="flex min-w-0 flex-col gap-2">
        <h3 className="text-sm font-bold">{props.title}</h3>
        {props.children}
      </div>
      <Button
        href={checkoutHref(props.changeStep, props.checkoutId)}
        prefetch={false}
        variant="link"
        size="sm"
        aria-label={props.changeLabel}
      >
        {props.changeText}
      </Button>
    </div>
  );
}
