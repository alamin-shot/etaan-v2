import { z } from "zod";

import { PRODUCT_LIMITS as MAX } from "@/constants/admin/products";
import { textLines } from "@/lib/text/text-lines";
import { photoRuleBroken } from "@/validations/api/admin/product-photo-schemas";
import type { PhotoRuleInput } from "@/types/media/photo-rules";
import type { ProductEditorErrors } from "@/types/forms/admin-product";

// Details and care: one point per line.
export const detailLines = (t: ProductEditorErrors) =>
  z.string().refine((text) => {
    const list = textLines(text);
    return (
      list.length <= MAX.details &&
      list.every((line) => line.length <= MAX.detail)
    );
  }, t.lines);

// The photo rules (D-264). A draft with a date is checked like a published product: it goes live
// without another look.
export const photosFit = ({
  status,
  publishAt,
  ...rest
}: PhotoRuleInput & { publishAt: { day: string } }) =>
  photoRuleBroken({ ...rest, status: publishAt.day ? "active" : status }) ===
  null;

// The model's height in cm, typed as text.
export const isModelHeight = (text: string) =>
  /^\d{2,3}$/.test(text) &&
  Number(text) >= MAX.heightMin &&
  Number(text) <= MAX.heightMax;
