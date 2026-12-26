import { code128 } from "@/lib/admin/barcode/code-128";
import type { BarcodeProps } from "@/types/admin/barcode";

// A barcode with its text under it, sharp at any size. The white edge scanners need belongs to it.
export function Barcode({ text, className }: BarcodeProps) {
  const shape = code128(text);
  return (
    <figure className={className}>
      {shape ? (
        <svg
          viewBox={`-10 0 ${shape.width + 20} 1`}
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
          fill="currentColor"
          aria-hidden="true"
          className="h-full min-h-0 w-full flex-1"
        >
          {shape.bars.map(({ x, width }) => (
            <rect key={x} x={x} width={width} height="1" />
          ))}
        </svg>
      ) : null}
      <figcaption className="text-center break-all">{text}</figcaption>
    </figure>
  );
}
