import Link from "next/link";

import { getDictionary } from "@/lib/i18n/get-dictionary";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import { getDeliveryZonesCached } from "@/services/content/get-delivery-zones-cached";
import type { DeliveryInfoProps } from "@/types/components/pages/product";

// Delivery fees and times from the shop settings (D-048), never typed by hand here.
export async function DeliveryInfo({ locale }: DeliveryInfoProps) {
  const [t, delivery] = await Promise.all([
    getDictionary(locale, "product"),
    getDeliveryZonesCached(locale),
  ]);
  const zones = delivery.ok ? delivery.data.zones : [];
  const threshold = delivery.ok ? delivery.data.freeShippingThreshold : null;
  return (
    <div className="flex flex-col gap-4 text-sm">
      <dl className="flex flex-col gap-3">
        {zones.map((zone) => (
          <div key={zone.id} className="flex justify-between gap-4">
            <dt className="font-medium">{zone.name}</dt>
            <dd>
              {formatMoney(zone.fee.amount, locale)} ·{" "}
              {fill(t.deliveryEta, {
                min: formatNumber(zone.etaDays.min, locale),
                max: formatNumber(zone.etaDays.max, locale),
              })}
            </dd>
          </div>
        ))}
      </dl>
      {threshold ? (
        <p>
          {fill(t.freeDelivery, {
            amount: formatMoney(threshold.amount, locale),
          })}
        </p>
      ) : null}
      <Link href={`/${locale}/returns-policy`} className="underline">
        {t.returnsLink}
      </Link>
    </div>
  );
}
