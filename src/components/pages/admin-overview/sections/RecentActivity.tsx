import { AuditTimeline, Panel } from "@/components/shared/admin";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

// The last 5 audit entries ("Recent activity", D-250 Q7).
export function RecentActivity({ overview, t }: OverviewSectionProps) {
  return (
    <Panel id="recent-activity" title={t.overview.recentActivityHeading}>
      <AuditTimeline
        entries={overview.recentActivity}
        empty={t.overview.emptyData}
        t={t}
      />
    </Panel>
  );
}
