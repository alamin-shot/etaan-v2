"use client";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useCarousel } from "@/hooks/common/use-carousel";
import { cn } from "@/lib/cn";
import type {
  CarouselProps,
  CarouselVariant,
} from "@/types/components/ui/carousel";

const slideWidth: Record<CarouselVariant, string> = {
  rail: "w-[45%] sm:w-1/3 lg:w-1/4",
  gallery: "w-full",
  "gallery-grid": "w-full md:w-auto",
};

// "gallery-grid": a swipe gallery on phones, all images side by side in two columns from md.
// Swipeable scroll-snap track; keyboard users scroll it with arrow keys or use the buttons.
export function Carousel({
  label,
  items,
  variant = "rail",
  loop = false,
  onIndexChange,
  labels,
  className,
}: CarouselProps) {
  const { trackRef, index, canPrevious, canNext, previous, next } = useCarousel(
    {
      count: items.length,
      loop,
      onIndexChange,
    },
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("flex flex-col gap-3", className)}
    >
      <ul
        ref={trackRef}
        // Focusable so keyboard users can scroll the track with arrow keys.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className={cn(
          "flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto overscroll-x-contain",
          variant === "gallery-grid" && "md:grid md:grid-cols-2",
        )}
      >
        {items.map((item, i) => (
          <li
            key={item.id}
            aria-roledescription="slide"
            aria-label={labels.slide(i + 1, items.length)}
            className={cn("shrink-0 snap-start", slideWidth[variant])}
          >
            {item.content}
          </li>
        ))}
      </ul>
      <div
        className={cn(
          "flex items-center justify-end gap-2",
          variant === "gallery-grid" && "md:hidden",
        )}
      >
        {variant !== "rail" ? (
          <p aria-live="polite" className="mr-auto text-sm tabular-nums">
            {labels.slide(index + 1, items.length)}
          </p>
        ) : null}
        <IconButton
          label={labels.previous}
          icon={<Icon name="chevron-left" />}
          variant="outline"
          size="sm"
          disabled={!canPrevious}
          onClick={previous}
        />
        <IconButton
          label={labels.next}
          icon={<Icon name="chevron-right" />}
          variant="outline"
          size="sm"
          disabled={!canNext}
          onClick={next}
        />
      </div>
    </section>
  );
}
