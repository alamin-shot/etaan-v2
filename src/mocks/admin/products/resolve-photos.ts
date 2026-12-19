import { mediaUrl, readMediaRecord } from "@/mocks/admin/media/media-store";
import { photosOf } from "@/mocks/helpers/product-photos";
import type { ProductEditable } from "@/types/api/admin/products";
import type { MockProduct } from "@/types/mocks/catalog";
import type { MockPhoto } from "@/types/mocks/media";
import type { MockStore } from "@/types/mocks/store";

// The editor's photo list → stored photos with address and size (L1, D-264). A photo is either
// already on this product or a confirmed upload; anything else makes the list invalid (null).
export async function resolvePhotos(
  store: MockStore,
  refs: ProductEditable["photos"],
  current?: MockProduct,
): Promise<MockPhoto[] | null> {
  const known = current ? photosOf(current) : [];
  const resolved = await Promise.all(
    refs.map(async (ref): Promise<MockPhoto | null> => {
      const kept = known.find((photo) => photo.mediaId === ref.mediaId);
      if (kept) return { ...kept, colour: ref.colour, alt: ref.alt };
      if (!ref.mediaId.startsWith("med_")) return null;
      const record = await readMediaRecord(store, ref.mediaId);
      if (record?.status !== "ready") return null;
      return {
        ...ref,
        src: mediaUrl(ref.mediaId),
        width: record.width,
        height: record.height,
      };
    }),
  );
  const photos = resolved.filter((photo) => photo !== null);
  return photos.length === refs.length ? photos : null;
}
