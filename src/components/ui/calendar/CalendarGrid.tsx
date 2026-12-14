import { formatIsoDate } from "@/lib/date/format-date";
import { isWithin } from "@/lib/date/iso-date";
import { cn } from "@/lib/cn";
import type { CalendarGridProps } from "@/types/components/ui/calendar";

// Month table (role="grid"); only the focused day is in the tab order (roving tabindex).
export function CalendarGrid({
  weeks,
  month,
  value,
  focused,
  today,
  min,
  max,
  locale,
  onPick,
  onKeyDown,
}: CalendarGridProps) {
  const header = weeks[0] ?? [];

  return (
    <table
      role="grid"
      onKeyDown={onKeyDown}
      className="w-full border-collapse text-center text-sm"
    >
      <thead>
        <tr>
          {header.map((iso) => (
            <th
              key={iso}
              scope="col"
              abbr={formatIsoDate(iso, locale, { weekday: "long" })}
              className="h-9 text-xs font-medium text-fg-muted"
            >
              {formatIsoDate(iso, locale, { weekday: "narrow" })}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {weeks.map((week) => (
          <tr key={week[0]}>
            {week.map((iso) => {
              const outside = !iso.startsWith(month);
              const selected = iso === value;
              return (
                <td
                  key={iso}
                  role="gridcell"
                  aria-selected={selected}
                  className="p-0"
                >
                  <button
                    type="button"
                    data-iso={iso}
                    tabIndex={iso === focused ? 0 : -1}
                    disabled={!isWithin(iso, min, max)}
                    aria-label={formatIsoDate(iso, locale, {
                      dateStyle: "full",
                    })}
                    aria-current={iso === today ? "date" : undefined}
                    onClick={() => onPick(iso)}
                    className={cn(
                      "mx-auto flex size-10 items-center justify-center tabular-nums hover:bg-bg-subtle",
                      "disabled:cursor-not-allowed disabled:text-fg-muted disabled:line-through disabled:hover:bg-transparent",
                      outside && "text-fg-muted",
                      iso === today && "underline underline-offset-4",
                      selected &&
                        "bg-bg-inverse font-bold text-fg-inverse hover:bg-bg-inverse",
                    )}
                  >
                    {formatIsoDate(iso, locale, { day: "numeric" })}
                  </button>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
