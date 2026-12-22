import { CHECKOUT_STEPS } from "@/constants/checkout/checkout";
import { cn } from "@/lib/cn";
import type { CheckoutStepsProps } from "@/types/components/pages/checkout";

// Where the customer is: 1 Address, 2 Payment, 3 Review.
export function CheckoutSteps({ current, t }: CheckoutStepsProps) {
  const labels = {
    address: t.stepAddress,
    payment: t.stepPayment,
    review: t.stepReview,
  };
  return (
    <ol aria-label={t.steps} className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {CHECKOUT_STEPS.map((step, index) => (
        <li
          key={step}
          aria-current={step === current ? "step" : undefined}
          className={cn(
            "border-b-2 pb-1",
            step === current
              ? "border-fg font-bold"
              : "border-transparent text-fg-muted",
          )}
        >
          {index + 1}. {labels[step]}
        </li>
      ))}
    </ol>
  );
}
