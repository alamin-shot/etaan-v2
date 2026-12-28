import { CheckboxField } from "@/components/shared/form";
import type { CategoryTicksProps } from "@/types/components/shared/admin-category-ticks";

// One tick per category; the form value is a list of { id, chosen } in the same order.
export function CategoryTicks({ name, categories }: CategoryTicksProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3">
      {categories.map(({ value, label }, index) => (
        <CheckboxField
          key={value}
          name={`${name}.${index}.chosen`}
          label={label}
        />
      ))}
    </div>
  );
}
