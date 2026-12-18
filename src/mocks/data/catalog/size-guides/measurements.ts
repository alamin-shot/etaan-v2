import type { MeasurePoint } from "@/types/catalog/size-guide";
import type { MockMeasurement } from "@/types/mocks/catalog-content";

// Names and how-to-measure notes shared by the guides (sample text, D-033). The garment lies flat.
export const MOCK_MEASUREMENTS: Record<MeasurePoint, MockMeasurement> = {
  chest: {
    label: "Chest width",
    howTo: "Measure straight across from one armpit to the other.",
  },
  length: {
    label: "Length from centre back",
    howTo:
      "Measure down the centre of the back, from the neck seam to the hem.",
  },
  shoulder: {
    label: "Shoulder width",
    howTo: "Measure across the back from one shoulder seam to the other.",
  },
  sleeve: {
    label: "Sleeve length",
    howTo: "Measure from the shoulder seam to the end of the sleeve.",
  },
  waist: {
    label: "Waist width",
    howTo: "Measure straight across the top of the waistband.",
  },
  hip: {
    label: "Hip width",
    howTo: "Measure straight across the widest part of the hips.",
  },
  inseam: {
    label: "Inside leg",
    howTo: "Measure the inner seam from the crotch to the hem.",
  },
  outseam: {
    label: "Full length",
    howTo: "Measure the outer seam from the waistband to the hem.",
  },
};
