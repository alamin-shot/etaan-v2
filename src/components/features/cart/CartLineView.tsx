import Image from "next/image";
import Link from "next/link";

import { CartLineNotes } from "./CartLineNotes";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { PriceTag } from "@/components/ui/price-tag";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { fill } from "@/lib/text/fill";
import type { CartLineViewProps } from "@/types/components/features/cart";

// Photo, name, colour / size, notes, quantity, line price and remove. Max = the server's limit
// (D-280). A line that cannot be bought keeps only its text and "remove" (L6).
export function CartLineView(props: CartLineViewProps) {
  const { line, labels, pending, onNavigate } = props;
  const name = { name: line.product.name };
  return (
    <li className="flex gap-3 py-4" aria-busy={pending}>
      <Image
        src={line.product.image.src}
        alt={line.product.image.alt}
        width={80}
        height={100}
        sizes="80px"
        className="h-25 w-20 shrink-0 object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
        <div className="flex items-start justify-between gap-2">
          {line.status === "unavailable" ? (
            <p className="font-medium">{line.product.name}</p>
          ) : (
            <Link
              href={`/p/${line.product.slug}`}
              prefetch={false}
              onClick={onNavigate}
              className="font-medium hover:underline"
            >
              {line.product.name}
            </Link>
          )}
          <IconButton
            label={fill(labels.remove, name)}
            icon={<Icon name="trash" size={16} />}
            variant="ghost"
            size="sm"
            disabled={pending}
            onClick={props.onRemove}
          />
        </div>
        <p className="text-fg-muted">
          {line.colour.name} · {line.size.label}
        </p>
        <CartLineNotes line={line} labels={labels} reduced={props.reduced} />
        {line.status === "ok" ? (
          <div className="mt-auto flex items-center justify-between gap-2">
            <QuantityStepper
              value={line.qty}
              max={line.maxQty}
              onChange={props.onQty}
              disabled={pending}
              variant="compact"
              labels={{
                quantity: labels.quantity,
                decrease: fill(labels.decrease, name),
                increase: fill(labels.increase, name),
              }}
            />
            <PriceTag amount={line.lineTotal.amount} />
          </div>
        ) : null}
      </div>
    </li>
  );
}
