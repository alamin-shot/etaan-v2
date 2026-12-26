import { Button } from "@/components/ui/button";
import { fill } from "@/lib/text/fill";
import type { GapListProps } from "@/types/components/pages/admin-product-guide";

// One group of empty fields; each opens its field.
export function GapList({ title, fields, onPick, t }: GapListProps) {
  if (fields.length === 0) return null;
  const label = {
    name: t.fields.name,
    description: t.fields.description,
    productType: t.fields.type,
    categoryId: t.fields.category,
    colours: t.fields.colours,
    sizes: t.fields.sizes,
    price: t.fields.price,
    photos: t.guide.photos,
    stock: t.fields.stock,
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      <h3 className="w-full text-xs text-fg-muted sm:w-48">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {fields.map((field) => (
          <li key={field}>
            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-label={fill(t.guide.goTo, { field: label[field] })}
              onClick={() => onPick(field)}
            >
              {label[field]}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
