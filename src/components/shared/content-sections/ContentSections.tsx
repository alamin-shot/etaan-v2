import { HeroBanner } from "./hero-banner";
import { ProductRailSection } from "./ProductRailSection";
import { TabbedRail } from "./TabbedRail";
import { TileGrid } from "./TileGrid";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productCardLabels } from "@/lib/catalog/product-card-labels";
import type { ContentSectionsProps } from "@/types/components/shared/content-sections";

// Renders the fixed section types (D-139) of the home page and audience landings (D-135), in order.
// Sections fetch their own products in parallel (siblings render concurrently on the server). From the
// third one on they are laid out only when they come near the screen (defer-render, D-222).
export async function ContentSections({
  sections,
  heroHeading,
  afterFirst,
  fixedVideo,
}: ContentSectionsProps) {
  const t = await getDictionary("catalog");
  const context = {
    cardLabels: productCardLabels(t),
    carouselLabels: { previous: t.previous, next: t.next, slide: t.slide },
    viewAllLabel: t.viewAll,
  };
  const [first, ...rest] = sections.map((section, index) => {
    const key = `${section.type}-${index}`;
    switch (section.type) {
      case "heroBanner":
      case "promoBanner":
        return (
          <HeroBanner
            key={key}
            section={section}
            priority={index === 0}
            heading={index === 0 ? heroHeading : "h2"}
            firstScreen={index === 0 && heroHeading === "h1"}
            fixedVideo={
              index === 0 && section.type === "heroBanner"
                ? fixedVideo
                : undefined
            }
            videoLabels={{ pause: t.pauseVideo, play: t.playVideo }}
          />
        );
      case "tileGrid":
        return <TileGrid key={key} section={section} />;
      case "tabbedRail":
        return <TabbedRail key={key} section={section} {...context} />;
      case "productRail":
        return <ProductRailSection key={key} section={section} {...context} />;
    }
  });
  return (
    <div className="flex flex-col gap-section pb-section [&>*:nth-child(n+3)]:defer-render">
      {first}
      {afterFirst}
      {rest}
    </div>
  );
}
