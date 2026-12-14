import {
  CarouselDemo,
  DateDemos,
  RatingDemo,
  SliderDemo,
  TabsDemo,
} from "@/components/pages/dev-ui/demos";
import {
  AccordionPreview,
  PaginationPreview,
  SkeletonSetPreview,
  ThemeTogglePreview,
} from "@/components/pages/dev-ui/sections";
import { PREVIEW_MORE } from "@/constants/dev-ui/preview-more";
import type { PreviewSectionEntry } from "@/types/components/pages/dev-ui";
import type { Locale } from "@/types/i18n/locale";

// Batch 5–6 and the shared M1 pieces, after the batch 1–4 sections.
export function previewSectionsMore(locale: Locale): PreviewSectionEntry[] {
  const p = { more: PREVIEW_MORE[locale], locale };
  return [
    { id: "tabs", title: "Tabs", content: <TabsDemo {...p} /> },
    {
      id: "accordion",
      title: "Accordion",
      content: <AccordionPreview {...p} />,
    },
    {
      id: "pagination",
      title: "Pagination",
      content: <PaginationPreview {...p} />,
    },
    { id: "rating", title: "Rating", content: <RatingDemo {...p} /> },
    {
      id: "slider",
      title: "Slider · RangeSlider",
      content: <SliderDemo {...p} />,
    },
    { id: "carousel", title: "Carousel", content: <CarouselDemo {...p} /> },
    {
      id: "dates",
      title: "Calendar · DatePicker",
      content: <DateDemos {...p} />,
    },
    { id: "skeletons", title: "Skeleton set", content: <SkeletonSetPreview /> },
    {
      id: "shared",
      title: "ThemeToggle · ErrorView",
      content: <ThemeTogglePreview {...p} />,
    },
  ];
}
