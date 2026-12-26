import { qrPath } from "@/lib/qr/qr-path";
import type { QrCodeProps } from "@/types/components/ui/qr-code";

// A QR code, always black on white: many phones can't read it the other way round.
export function QrCode({ text, label }: QrCodeProps) {
  const { path, size } = qrPath(text);
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      className="size-56 max-w-full rounded-control"
    >
      <rect width={size} height={size} fill="#fff" />
      <path d={path} fill="#000" />
    </svg>
  );
}
