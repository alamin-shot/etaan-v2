import { cn } from "@/lib/cn";
import type { FacetValuesProps } from "@/types/components/shared/listing-filters";

// Values as text options in two columns (reference §17.1): chosen ones are bold and pressed; colours
// get a small square swatch (SVG fill, no inline style). A click applies at once.
export function FacetValues({ values, selected, onToggle }: FacetValuesProps) {
  return (
    <ul className="grid grid-cols-2 gap-x-4">
      {values.map((value) => {
        const pressed = selected.includes(value.code);
        return (
          <li key={value.code}>
            <button
              type="button"
              aria-pressed={pressed}
              onClick={() => onToggle(value.code)}
              className={cn(
                "flex min-h-11 w-full items-center gap-2 text-left text-sm hover:underline",
                pressed && "font-bold",
              )}
            >
              {value.swatch ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  width={12}
                  height={12}
                  className="shrink-0 border border-border"
                >
                  <rect width="12" height="12" fill={value.swatch} />
                </svg>
              ) : null}
              {value.label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
