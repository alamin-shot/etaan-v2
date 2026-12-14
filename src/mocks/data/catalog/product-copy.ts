import type { LocalizedText } from "@/types/mocks/handler";

// Sample product text (clearly marked); the real copy comes from the catalogue team.
export const SAMPLE_DESCRIPTION: LocalizedText = {
  en: "Sample product description for development. Real product text will come from the catalogue.",
  bn: "ডেভেলপমেন্টের জন্য নমুনা পণ্যের বিবরণ। আসল লেখা ক্যাটালগ থেকে আসবে।",
};

export const SAMPLE_DETAILS: LocalizedText[] = [
  { en: "Sample detail: soft woven fabric", bn: "নমুনা তথ্য: নরম বোনা কাপড়" },
  { en: "Sample detail: made in Bangladesh", bn: "নমুনা তথ্য: বাংলাদেশে তৈরি" },
];

export const SAMPLE_CARE: LocalizedText[] = [
  {
    en: "Machine wash cold, inside out",
    bn: "ঠান্ডা পানিতে উল্টো করে মেশিনে ধুয়ে নিন",
  },
  {
    en: "Do not bleach; iron on medium heat",
    bn: "ব্লিচ করবেন না; মাঝারি তাপে ইস্ত্রি করুন",
  },
];

export const IMAGE_SIDE_LABEL: Record<"front" | "back", LocalizedText> = {
  front: { en: "front view", bn: "সামনে থেকে" },
  back: { en: "back view", bn: "পেছন থেকে" },
};
