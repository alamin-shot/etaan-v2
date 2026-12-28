import { FieldCard } from "@/components/shared/admin/editor";
import { BannerPictures } from "@/components/shared/admin/media";
import { TextField } from "@/components/shared/form";
import type { PromoBannerCardProps } from "@/types/components/pages/admin-discount";

// The optional picture of a code (with its own link) or of a flash sale.
export function PromoBannerCard({
  title,
  hint,
  withLink,
  banner,
}: PromoBannerCardProps) {
  return (
    <FieldCard title={title} description={hint}>
      <BannerPictures path="banner" t={banner.t} photos={banner.photos} />
      {withLink ? (
        <TextField
          name="banner.href"
          label={banner.t.href}
          hint={banner.t.hrefHint}
        />
      ) : null}
    </FieldCard>
  );
}
