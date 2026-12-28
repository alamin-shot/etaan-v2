import { BannerPictures } from "@/components/shared/admin/media";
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
      <BannerPictures path={path} t={f} photos={photos} />
    </>
  );
}
