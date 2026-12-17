import { ChartTable, LineChart } from "@/components/shared/admin";
import { Card } from "@/components/ui/card";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

// Daily revenue, this period vs the previous one (plan 16 §6), with a table for screen readers.
export function RevenueSection({ overview, t }: OverviewSectionProps) {
  const text = t.overview;
  return (
    <Card
      as="section"
      padding="md"
      className="flex flex-col gap-3"
      aria-labelledby="revenue"
    >
      <h2 id="revenue" className="text-lg font-semibold">
        {text.revenueHeading}
      </h2>
      {overview.revenue.length === 0 ? (
        <p className="text-sm text-fg-muted">{text.emptyData}</p>
      ) : (
        <>
          <LineChart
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
    </Card>
  );
}
