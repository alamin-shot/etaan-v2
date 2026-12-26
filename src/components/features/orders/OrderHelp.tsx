import type { OrderHelpProps } from "@/types/components/features/orders";

// Customers change or cancel an order by phone (D-282 Q11). Hidden until the shop has a number.
export function OrderHelp({ phone, t }: OrderHelpProps) {
  if (!phone) return null;
  return (
    <p className="text-sm">
      {t.help}{" "}
      <a href={`tel:${phone}`} className="font-semibold underline">
        {phone}
      </a>
    </p>
  );
}
