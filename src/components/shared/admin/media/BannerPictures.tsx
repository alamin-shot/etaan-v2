import { ImageField } from "./ImageField";
import type { BannerPicturesProps } from "@/types/components/shared/admin-media";

// The two pictures of a banner: computers and phones. `path` holds desktopImage and mobileImage.
export function BannerPictures({ path, t, photos }: BannerPicturesProps) {
  return (
    <div className="grid items-start gap-5 md:grid-cols-2">
      <ImageField
        name={`${path}.desktopImage`}
        label={t.desktop}
        hint={t.desktopHint}
        t={photos}
      />
      <ImageField
        name={`${path}.mobileImage`}
        label={t.mobile}
        hint={t.mobileHint}
        t={photos}
      />
    </div>
  );
}
