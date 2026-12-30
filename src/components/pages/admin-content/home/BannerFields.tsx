import { BannerPictures } from "@/components/shared/admin/media";
import { VideoField } from "@/components/shared/admin/media/video";
import { TextField } from "@/components/shared/form";
import type { SectionFieldsProps } from "@/types/components/pages/admin-content";

// A banner's link, its video for all screens and its two pictures.
export function BannerFields({ path, t, photos, videos }: SectionFieldsProps) {
  const f = t.home.fields;
  return (
    <>
      <TextField
        name={`${path}.href`}
        label={f.href}
        hint={f.hrefHint}
        required
      />
      {videos ? (
        <>
          <VideoField name={`${path}.video`} t={t.home.video} />
          <p className="text-sm text-fg-muted">{t.home.video.pictures}</p>
        </>
      ) : null}
      <BannerPictures path={path} t={f} photos={photos} />
    </>
  );
}
