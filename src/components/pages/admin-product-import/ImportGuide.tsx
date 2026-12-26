import { Panel } from "@/components/shared/admin";
import { Badge } from "@/components/ui/badge";
import { IMPORT_COLUMNS, IMPORT_NEEDED } from "@/constants/admin/product-tools";
import type { ImportGuideProps } from "@/types/components/pages/admin-product-tools";

// What each column of the file holds.
export function ImportGuide({ t }: ImportGuideProps) {
  return (
    <Panel id="import-guide" title={t.title} description={t.intro}>
      <dl className="divide-y divide-border px-5 text-sm">
        {IMPORT_COLUMNS.map((name) => {
          const needed = IMPORT_NEEDED.some((one) => one === name);
          return (
            <div
              key={name}
              className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]"
            >
              <dt className="flex flex-wrap items-center gap-2">
                <code className="font-semibold">{name}</code>
                <Badge variant={needed ? "pill-warning" : "pill-neutral"}>
                  {needed ? t.needed : t.optional}
                </Badge>
              </dt>
              <dd className="text-fg-muted">{t.columns[name]}</dd>
            </div>
          );
        })}
      </dl>
    </Panel>
  );
}
