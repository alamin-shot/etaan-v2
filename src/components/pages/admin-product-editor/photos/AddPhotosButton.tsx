import { buttonClasses } from "@/components/ui/button/button-classes";
import { Icon } from "@/components/ui/icon";
import { PHOTO_INPUT_TYPES } from "@/constants/admin/media";
import { cn } from "@/lib/cn";
import type { AddPhotosButtonProps } from "@/types/components/pages/admin-product-photos";

// A file picker that looks like our outline button; the real input stays keyboard-focusable.
export function AddPhotosButton({
  label,
  disabled,
  onPick,
}: AddPhotosButtonProps) {
  return (
    <label
      className={cn(
        buttonClasses({ variant: "outline", size: "md", fullWidth: false }),
        "w-fit cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus",
        disabled && "pointer-events-none opacity-50",
      )}
    >
      <Icon name="plus" />
      {label}
      <input
        type="file"
        accept={PHOTO_INPUT_TYPES.join(",")}
        multiple
        disabled={disabled}
        className="sr-only"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = "";
          if (files.length > 0) onPick(files);
        }}
      />
    </label>
  );
}
