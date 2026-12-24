import { Panel } from "@/components/shared/admin";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { requirePermission } from "@/lib/admin/require-permission";
import { sitemapStatus } from "@/lib/admin/seo/sitemap-status";
import { formatLongDate } from "@/lib/date/format-long-date";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";

// Sitemap and robots at a glance, with links to both files (L4, D-278).
export async function SitemapStatus() {
  const [, t, status] = await Promise.all([
    requirePermission("seo.view", "/admin/seo"),
    getDictionary("admin"),
    sitemapStatus(),
  ]);
  const s = t.seo.status;
  const total = { count: status.total, files: status.files.length };
  return (
    <Panel id="sitemap-status" title={s.heading} description={s.summary}>
      <div className="flex flex-col gap-4 p-5 text-sm">
        <p className="text-base font-semibold">{fill(s.urls, total)}</p>
        {status.newest ? (
          <p>{fill(s.newest, { date: formatLongDate(status.newest) })}</p>
        ) : null}
        <p className="text-fg-muted">{s.private}</p>
        <Accordion
          items={[
            {
              id: "sitemap-details",
              title: s.details,
              content: (
                <>
                  <ul className="flex flex-wrap gap-x-6 gap-y-1 pb-3">
                    {status.files.map((file) => (
                      <li key={file.id}>
                        {fill(s.file, { file: file.id, count: file.count })}
                      </li>
                    ))}
                  </ul>
                  <p className="wrap-anywhere">
                    {fill(s.blocked, { paths: status.blocked.join(", ") })}
                  </p>
                </>
              ),
            },
          ]}
        />
        <div className="flex flex-wrap gap-3">
          <Button
            href="/sitemap.xml"
            variant="outline"
            size="sm"
            prefetch={false}
          >
            {s.openSitemap}
          </Button>
          <Button
            href="/robots.txt"
            variant="outline"
            size="sm"
            prefetch={false}
          >
            {s.openRobots}
          </Button>
        </div>
      </div>
    </Panel>
  );
}
