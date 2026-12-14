import { SIZE_DIAGRAM_SHAPES } from "@/constants/catalog/size-diagrams";
import { measureLetter } from "@/lib/catalog/measure-letter";
import type { GarmentDiagramProps } from "@/types/components/shared/size-guide";

const VIEWS = ["front", "back"] as const;

// Front and back of the garment with a lettered line per measurement; the letters match the table
// and the notes. Drawn in theme colours, so it works in light and dark.
export function GarmentDiagram({
  diagram,
  measurements,
  label,
}: GarmentDiagramProps) {
  const shape = SIZE_DIAGRAM_SHAPES[diagram];
  return (
    <div role="img" aria-label={label} className="grid grid-cols-2 gap-2">
      {VIEWS.map((view) => (
        <svg
          key={view}
          viewBox="0 0 400 500"
          aria-hidden="true"
          className="h-auto w-full"
        >
          <path d={shape.body} className="fill-bg-subtle stroke-fg-muted" />
          <path d={shape[view]} className="fill-none stroke-fg-muted" />
          {measurements.map(({ point }, index) => {
            const mark = shape.marks.find((item) => item.point === point);
            if (mark?.view !== view) return null;
            const [x1, y1, x2, y2] = mark.line;
            const [x, y] = mark.letter;
            return (
              <g key={point} className="fill-fg stroke-fg">
                <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={3} />
                <circle cx={x1} cy={y1} r={5} />
                <circle cx={x2} cy={y2} r={5} />
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  className="stroke-none text-[1.75rem] font-bold"
                >
                  {measureLetter(index)}
                </text>
              </g>
            );
          })}
        </svg>
      ))}
    </div>
  );
}
