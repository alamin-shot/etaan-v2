import type { FormImage } from "@/types/forms/admin-image";
import type { ShopImage } from "@/types/admin/content";

export const toFormImage = ({ src, ...rest }: ShopImage): FormImage => ({
  mediaId: "",
  url: src,
  ...rest,
});

/** null: a banner whose video stands in for the picture. */
export const toImageOrNull = (image: FormImage | null) =>
  image ? toImage(image) : null;

// The form is checked before: a missing picture never gets here.
export const toImage = (image: FormImage | null): ShopImage =>
  image
    ? {
        src: image.url,
        alt: image.alt,
        width: image.width,
        height: image.height,
      }
    : { src: "", alt: "", width: 1, height: 1 };
