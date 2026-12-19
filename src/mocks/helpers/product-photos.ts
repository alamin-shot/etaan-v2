import { productImage } from "@/mocks/helpers/product-image";
import type { ApiImage } from "@/types/api/image";
import type { MockProduct } from "@/types/mocks/catalog";
import type { MockPhoto } from "@/types/mocks/media";

const SIDES = ["front", "back"] as const;

// The generated demo photos of a seed product: front and back per colour. Only products that were
// never given photos in the admin use them (L1, D-264); a new product starts with none.
export function seedPhotos(product: MockProduct): MockPhoto[] {
  return product.colours.flatMap((colour) =>
    SIDES.map((side) => {
      const image = productImage(product, colour, side);
      return {
        mediaId: `seed_${product.productType}_${colour}_${side}`,
        colour,
        alt: image.alt,
        src: image.src,
        width: image.width,
        height: image.height,
      };
    }),
  );
}

export const photosOf = (product: MockProduct): MockPhoto[] =>
  product.photos ?? seedPhotos(product);

const toImage = (photo: MockPhoto): ApiImage => ({
  src: photo.src,
  alt: photo.alt,
  width: photo.width,
  height: photo.height,
});

// One colour's photos in shop order.
export const imagesOf = (product: MockProduct, colour: string): ApiImage[] =>
  photosOf(product)
    .filter((photo) => photo.colour === colour)
    .map(toImage);

// The main photo (first photo of the first colour) and the next one for hover, if any.
export function coverImages(product: MockProduct) {
  const [main, hover] = imagesOf(product, product.colours[0] ?? "");
  return { main, hover };
}
