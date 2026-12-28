import { DownloadLink } from "@/components/shared/admin";
import { FilterBar } from "@/components/shared/admin/list";
import { TabLinks } from "@/components/ui/tabs";
import { calendarLabels } from "@/lib/admin/calendar-labels";
import {
  reportExportHref,
  reportsHref,
} from "@/lib/admin/reports/reports-href";
import { formatIsoDate } from "@/lib/date/format-date";
import { fill } from "@/lib/text/fill";
import type { ReportControlsProps } from "@/types/components/pages/admin-reports";

// Which report, which days, and the file.
export function ReportControls({
  period,
  kinds,
  categories,
  canExport,
  admin,
  t,
}: ReportControlsProps) {
  const { kind, from, to } = period;
  const date = {
    kind: "date",
    placeholder: t.filters.date,
    labels: calendarLabels(admin),
  } as const;
  const day = (iso: string) => formatIsoDate(iso, { dateStyle: "long" });
  return (
    <>
      <TabLinks
        label={t.kinds.label}
        value={kind}
        items={kinds.map((id) => ({
          id,
          label: t.kinds[id],
          href: reportsHref({ kind: id, from, to }),
        }))}
      />
      <FilterBar
        filters={[
          { ...date, name: "from", label: t.filters.from },
          { ...date, name: "to", label: t.filters.to },
          ...(categories.length
            ? [
                {
                  kind: "select" as const,
                  name: "category",
                  label: t.filters.category,
                  options: categories,
                },
              ]
            : []),
        ]}
        t={admin.list}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>{fill(t.period, { from: day(from), to: day(to) })}</p>
        {canExport ? (
          <DownloadLink href={reportExportHref(period)}>
            {t.download}
          </DownloadLink>
        ) : null}
      </div>
    </>
  );
}
