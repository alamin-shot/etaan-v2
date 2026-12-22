import { siteConfig } from "@/config/site/site";
import type { OrderHelpProps } from "@/types/components/features/orders";

// Customers change or cancel an order by phone (D-282 Q11). Hidden until the shop has a number.
export function OrderHelp({ t }: OrderHelpProps) {
  const { supportPhone } = siteConfig;
  if (!supportPhone) return null;
  return (
    <p className="text-sm">
      {t.help}{" "}
      <a href={`tel:${supportPhone}`} className="font-semibold underline">
        {supportPhone}
      </a>
    </p>
  );
}
