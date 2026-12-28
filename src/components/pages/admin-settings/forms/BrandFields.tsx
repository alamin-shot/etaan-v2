import { RowLink } from "@/components/shared/admin";
import { FieldCard } from "@/components/shared/admin/editor";
import { ImageField } from "@/components/shared/admin/media";
import type { BrandFieldsProps } from "@/types/components/pages/admin-settings";

// Logo and tab icon (plan 27), and the way to the banners of the home page.
export function BrandFields({ brand, t }: BrandFieldsProps) {
  const field = { withoutAlt: true, t: brand.photos };
  return (
    <FieldCard title={t.title} description={t.description}>
      <div className="grid items-start gap-5 md:grid-cols-2">
        <ImageField name="logo" label={t.logo} hint={t.logoHint} {...field} />
        <ImageField
          name="icon"
          label={t.icon}
          hint={t.iconHint}
          kind="icon"
          {...field}
        />
      </div>
      {brand.withBanners ? (
        <p className="text-sm">
          <RowLink href="/admin/content/home">{t.banners}</RowLink>
        </p>
      ) : null}
    </FieldCard>
  );
}
