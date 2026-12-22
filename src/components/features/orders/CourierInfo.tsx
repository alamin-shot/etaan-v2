import { COURIER_NAMES } from "@/constants/orders/courier-names";
import type { CourierInfoProps } from "@/types/components/features/orders";

// Who carries the parcel, its tracking number, and the courier's own page (https only) when known.
export function CourierInfo({ courier, t }: CourierInfoProps) {
  return (
    <div className="flex flex-col gap-1 text-sm">
      <p>
        {t.courier}: {COURIER_NAMES[courier.courier] ?? t.otherCourier}
      </p>
      <p>
        {t.trackingNumber}: <strong>{courier.trackingNumber}</strong>
      </p>
      {courier.url ? (
        <a
          href={courier.url}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="self-start font-semibold underline"
        >
          {t.trackParcel}
        </a>
      ) : null}
    </div>
  );
}
