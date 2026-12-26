import { fill } from "@/lib/text/fill";
import type { ParcelRowProps } from "@/types/components/pages/admin-delivery";

// The tracking number and the courier's own page (https only).
export function ParcelTracking({ row, t }: ParcelRowProps) {
  return (
    <div className="flex flex-col items-start">
      <span className="break-all">{row.trackingNumber}</span>
      {row.url ? (
        <a
          href={row.url}
          target="_blank"
          rel="noopener noreferrer nofollow"
          aria-label={fill(t.parcels.followNamed, { number: row.order.number })}
          className="text-xs font-semibold underline"
        >
          {t.parcels.follow}
        </a>
      ) : null}
    </div>
  );
}
