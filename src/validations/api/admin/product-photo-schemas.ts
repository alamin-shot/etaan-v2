import { z } from "zod";

import { PHOTO_LIMITS } from "@/constants/admin/media";
import type {
  PhotoRuleBroken,
  PhotoRuleInput,
} from "@/types/media/photo-rules";

const code = z.string().regex(/^[a-z0-9_/-]{1,80}$/);

// One photo as staff save it (L1, D-264): uploaded (`med_…`) or a generated demo photo (`seed_…`).
export const photoRefSchema = z.object({
  mediaId: z.string().regex(/^(med|seed)_[a-z0-9_-]{1,80}$/),
  colour: code,
  alt: z.string().trim().min(1).max(PHOTO_LIMITS.alt),
});

// The same photo as the server answers it.
export const photoSchema = photoRefSchema.extend({
  url: z.string().min(1),
  width: z.int().positive(),
  height: z.int().positive(),
});

// The photo rules (D-264): only chosen colours, up to 8 each, and a published product needs at
// least one photo for every colour. Shared by the API check and the editor form.
export function photoRuleBroken(
  product: PhotoRuleInput,
): PhotoRuleBroken | null {
  const count = (colour: string) =>
    product.photos.filter((photo) => photo.colour === colour).length;
  if (product.photos.some((photo) => !product.colours.includes(photo.colour))) {
    return "colour";
  }
  if (
    product.colours.some((colour) => count(colour) > PHOTO_LIMITS.perColour)
  ) {
    return "tooMany";
  }
  const live = product.status === "active";
  return live && product.colours.some((colour) => count(colour) === 0)
    ? "missing"
    : null;
}
