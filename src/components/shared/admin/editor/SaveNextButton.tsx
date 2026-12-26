import { Button } from "@/components/ui/button";
import { SAVE_NEXT } from "@/lib/dom/is-save-next";
import type { SaveNextButtonProps } from "@/types/components/shared/admin-editor";

// Saves like the main button, then the form starts again, empty.
export function SaveNextButton({
  disabled,
  size,
  children,
}: SaveNextButtonProps) {
  return (
    <Button
      type="submit"
      name="then"
      value={SAVE_NEXT}
      variant="outline"
      size={size}
      disabled={disabled}
    >
      {children}
    </Button>
  );
}
