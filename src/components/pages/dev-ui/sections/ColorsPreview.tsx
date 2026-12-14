import { PREVIEW_COLOR_SWATCHES } from "@/constants/dev-ui/preview-tokens";
import { cn } from "@/lib/cn";

export function ColorsPreview() {
  return (
    <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
      {PREVIEW_COLOR_SWATCHES.map(([name, swatch]) => (
        <li key={name} className="flex flex-col gap-1">
          <span
            aria-hidden="true"
            className={cn("h-10 border border-border", swatch)}
          />
          <span className="font-mono text-2xs">{name}</span>
        </li>
      ))}
    </ul>
  );
}
