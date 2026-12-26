import { z } from "zod";

import { MEASURE_POINTS, SIZE_DIAGRAMS } from "@/constants/catalog/size-guide";

// GET /catalog/size-guides/{id} (D-033, D-221): what is measured (in letter order A, B, C…) and one
// entry per size with a centimetre value for each measurement. Inches are calculated by the UI.
const guideOf = (cm: z.ZodNumber) =>
  z
    .object({
      id: z.string(),
      title: z.string(),
      diagram: z.enum(SIZE_DIAGRAMS),
      measurements: z
        .array(
          z.object({
            point: z.enum(MEASURE_POINTS),
            label: z.string(),
            howTo: z.string(),
          }),
        )
        .min(1),
      sizes: z
        .array(
          z.object({
            code: z.string(),
            label: z.string(),
            cm: z.array(cm),
          }),
        )
        .min(1),
    })
    .refine(
      (guide) =>
        guide.sizes.every(
          (size) => size.cm.length === guide.measurements.length,
        ),
      { path: ["sizes"], message: "One value per measurement" },
    );

export const sizeGuideSchema = guideOf(z.number().positive());
// What staff see: 0 is "not measured"; the shop doesn't get such sizes (D-332).
export const staffSizeGuideSchema = guideOf(z.number().nonnegative());

// The list for /size-guide (D-140).
export const sizeGuideListSchema = z.array(
  z.object({ id: z.string(), title: z.string() }),
);
