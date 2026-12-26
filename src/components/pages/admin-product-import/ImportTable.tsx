import { Badge } from "@/components/ui/badge";
import { fill } from "@/lib/text/fill";
import type { ImportTableProps } from "@/types/components/pages/admin-product-tools";

// Each line of the file with its name and what is wrong with it.
export function ImportTable({ file, t }: ImportTableProps) {
  const ready = file.lines.filter(({ product }) => product).length;
  const broken = file.lines.length - ready;
  return (
    <div className="flex flex-col gap-3">
      <p role="status" className="text-sm font-medium">
        {fill(t.file, { name: file.name, ready, broken })}
      </p>
      <ul
        aria-label={t.caption}
        className="divide-y divide-border rounded-card border border-border text-sm"
      >
        {file.lines.map(({ line, name, product, problems }) => (
          <li
            key={line}
            className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-3 gap-y-1 px-4 py-3 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.5fr)]"
          >
            <span className="text-fg-muted tabular-nums">
              {t.columns.line} {line}
            </span>
            <span className="font-semibold break-words">{name}</span>
            <span className="col-start-2 sm:col-start-3">
              {product ? (
                <Badge variant="pill-success">{t.ready}</Badge>
              ) : (
                <span className="text-danger">
                  {problems.map((problem) => t.problems[problem]).join(" ")}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
