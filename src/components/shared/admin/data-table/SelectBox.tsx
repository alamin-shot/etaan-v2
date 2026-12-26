import { Checkbox } from "@/components/ui/checkbox";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import type { SelectBoxProps } from "@/types/components/shared/admin-data-table";

// A row tick box: the shared Checkbox with its label for screen readers only.
export function SelectBox({ label, ...props }: SelectBoxProps) {
  return (
    <Checkbox {...props} label={<VisuallyHidden>{label}</VisuallyHidden>} />
  );
}
