import type { MeasurePoint } from "@/types/catalog/size-guide";
import type { MockMeasurement } from "@/types/mocks/catalog";

// Names and how-to-measure notes shared by the guides (sample text, D-033). The garment lies flat.
export const MOCK_MEASUREMENTS: Record<MeasurePoint, MockMeasurement> = {
  chest: {
    label: { en: "Chest width", bn: "বুকের চওড়া" },
    howTo: {
      en: "Measure straight across from one armpit to the other.",
      bn: "এক বগলের নিচ থেকে অন্য বগলের নিচ পর্যন্ত সোজা মাপুন।",
    },
  },
  length: {
    label: { en: "Length from centre back", bn: "পেছনের মাঝ বরাবর লম্বা" },
    howTo: {
      en: "Measure down the centre of the back, from the neck seam to the hem.",
      bn: "পেছনের মাঝ বরাবর গলার সেলাই থেকে নিচের প্রান্ত পর্যন্ত মাপুন।",
    },
  },
  shoulder: {
    label: { en: "Shoulder width", bn: "কাঁধের চওড়া" },
    howTo: {
      en: "Measure across the back from one shoulder seam to the other.",
      bn: "পেছন দিকে এক কাঁধের সেলাই থেকে অন্য কাঁধের সেলাই পর্যন্ত মাপুন।",
    },
  },
  sleeve: {
    label: { en: "Sleeve length", bn: "হাতার লম্বা" },
    howTo: {
      en: "Measure from the shoulder seam to the end of the sleeve.",
      bn: "কাঁধের সেলাই থেকে হাতার শেষ পর্যন্ত মাপুন।",
    },
  },
  waist: {
    label: { en: "Waist width", bn: "কোমরের চওড়া" },
    howTo: {
      en: "Measure straight across the top of the waistband.",
      bn: "কোমরবন্ধের ওপরের প্রান্ত বরাবর সোজা মাপুন।",
    },
  },
  hip: {
    label: { en: "Hip width", bn: "হিপের চওড়া" },
    howTo: {
      en: "Measure straight across the widest part of the hips.",
      bn: "হিপের সবচেয়ে চওড়া জায়গায় সোজা মাপুন।",
    },
  },
  inseam: {
    label: { en: "Inside leg", bn: "পায়ের ভেতরের লম্বা" },
    howTo: {
      en: "Measure the inner seam from the crotch to the hem.",
      bn: "পায়ের ভেতরের সেলাই বরাবর ওপর থেকে নিচের প্রান্ত পর্যন্ত মাপুন।",
    },
  },
  outseam: {
    label: { en: "Full length", bn: "পুরো লম্বা" },
    howTo: {
      en: "Measure the outer seam from the waistband to the hem.",
      bn: "বাইরের সেলাই বরাবর কোমরবন্ধ থেকে নিচের প্রান্ত পর্যন্ত মাপুন।",
    },
  },
};
