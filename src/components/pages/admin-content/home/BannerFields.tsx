import { ImageField } from "@/components/shared/admin/media";
import { TextField } from "@/components/shared/form";
import type { SectionFieldsProps } from "@/types/components/pages/admin-content";

// A banner's link and its two pictures.
export function BannerFields({ path, t, photos }: SectionFieldsProps) {
  const f = t.home.fields;
  return (
    <>
      <TextField
        name={`${path}.href`}
        label={f.href}
        hint={f.hrefHint}
        required
      />
      <div className="grid items-start gap-5 md:grid-cols-2">
        <ImageField
          name={`${path}.desktopImage`}
          label={f.desktop}
          hint={f.desktopHint}
          t={photos}
        />
        <ImageField
          name={`${path}.mobileImage`}
          label={f.mobile}
          hint={f.mobileHint}
          t={photos}
        />
      </div>
    </>
  );
}
