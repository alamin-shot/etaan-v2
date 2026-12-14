import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import type { LightboxArrowsProps } from "@/types/components/ui/lightbox";

const ROUND = "absolute top-1/2 -translate-y-1/2 rounded-full";

// Round ‹ › buttons over the photo. At an end the button stays in place (aria-disabled), so keyboard
// focus is never lost.
export function LightboxArrows({
  labels,
  onPrevious,
  onNext,
}: LightboxArrowsProps) {
  return (
    <>
      <IconButton
        label={labels.previous}
        icon={<Icon name="chevron-left" />}
        variant="secondary"
        aria-disabled={!onPrevious}
        onClick={onPrevious}
        className={`${ROUND} left-2 md:left-6`}
      />
      <IconButton
        label={labels.next}
        icon={<Icon name="chevron-right" />}
        variant="secondary"
        aria-disabled={!onNext}
        onClick={onNext}
        className={`${ROUND} right-2 md:right-6`}
      />
    </>
  );
}
