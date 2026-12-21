import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { PHOTO_INPUT_TYPES } from "@/constants/admin/media";
import { cn } from "@/lib/cn";
import type { PhotoDropZoneProps } from "@/types/components/pages/admin-product-photos";

// The dashed "add photos" tile (plan 20). The browser's own file input covers the whole tile, so a
// click, the keyboard and dropped files all work without extra code.
export function PhotoDropZone({
  label,
  hint,
  disabled,
  onPick,
}: PhotoDropZoneProps) {
  return (
    <label
      className={cn(
        "relative flex min-h-44 flex-col items-center justify-center gap-1 rounded-control border border-dashed border-border-strong p-4 text-center text-sm font-medium",
        "outline-offset-2 outline-focus transition-colors duration-(--duration-fast) hover:border-accent hover:bg-accent-soft has-[:focus-visible]:outline-2",
        disabled && "pointer-events-none opacity-50",
      )}
    >
      <AdminIcon name="image" className="mb-1 text-accent" />
      {label}
      <span aria-hidden="true" className="text-xs font-normal text-fg-muted">
        {hint}
      </span>
      <input
        type="file"
        accept={PHOTO_INPUT_TYPES.join(",")}
        multiple
        disabled={disabled}
        className="absolute inset-0 cursor-pointer opacity-0"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = "";
          if (files.length > 0) onPick(files);
        }}
      />
    </label>
  );
}
