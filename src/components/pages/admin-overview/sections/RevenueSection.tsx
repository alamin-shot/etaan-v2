import { AreaChart, ChartTable, Panel } from "@/components/shared/admin";
import { formatIsoDate } from "@/lib/date/format-date";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

const day = (iso: string) =>
  formatIsoDate(iso, { day: "numeric", month: "short", year: "numeric" });

// Daily revenue, this period vs the previous one (plan 16 §6), with a table for screen readers.
export function RevenueSection({ overview, t }: OverviewSectionProps) {
  const text = t.overview;
  const { from, to } = overview.period;
  return (
    <Panel
      id="revenue"
      title={text.revenueHeading}
      description={from === to ? day(from) : `${day(from)} – ${day(to)}`}
    >
      <div className="p-5">
        {overview.revenue.length === 0 ? (
          <p className="text-sm text-fg-muted">{text.emptyData}</p>
        ) : (
          <>
            <AreaChart
              points={overview.revenue}
              label={text.revenueHeading}
              legend={{
                current: text.revenueThis,
                previous: text.revenuePrevious,
              }}
            />
            <ChartTable points={overview.revenue} t={text} />
          </>
        )}
      </div>
    </Panel>
  );
}
