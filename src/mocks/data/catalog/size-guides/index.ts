import { SIZE_TABLES } from "@/mocks/data/catalog/size-guides/size-tables";
import type { MeasurePoint, SizeDiagram } from "@/types/catalog/size-guide";
import type { MockSizeGuide } from "@/types/mocks/catalog";

const POINTS: Record<SizeDiagram, MeasurePoint[]> = {
  top: ["chest", "length", "shoulder", "sleeve"],
  bottom: ["waist", "hip", "inseam", "outseam"],
};

const guide = (
  id: string,
  diagram: SizeDiagram,
  en: string,
  bn: string,
  sizes: MockSizeGuide["sizes"],
): MockSizeGuide => ({
  id,
  diagram,
  title: { en, bn },
  points: POINTS[diagram],
  sizes,
});

const T = SIZE_TABLES;

// Which guide a product opens: see helpers/size-guide-id.ts.
export const MOCK_SIZE_GUIDES: MockSizeGuide[] = [
  guide("men-tops", "top", "Men's tops", "পুরুষদের টপওয়্যার", T.menTops),
  guide(
    "men-bottoms",
    "bottom",
    "Men's bottoms",
    "পুরুষদের বটমওয়্যার",
    T.menBottoms,
  ),
  guide(
    "women-tops",
    "top",
    "Women's tops and dresses",
    "নারীদের টপস ও ড্রেস",
    T.womenTops,
  ),
  guide(
    "women-bottoms",
    "bottom",
    "Women's bottoms",
    "নারীদের বটমস",
    T.womenBottoms,
  ),
  guide(
    "kids-tops",
    "top",
    "Kids' tops and dresses",
    "শিশুদের টপস ও ড্রেস",
    T.kidsTops,
  ),
  guide(
    "kids-bottoms",
    "bottom",
    "Kids' bottoms",
    "শিশুদের বটমস",
    T.kidsBottoms,
  ),
  guide(
    "baby-tops",
    "top",
    "Baby tops and dresses",
    "বেবি টপস ও ড্রেস",
    T.babyTops,
  ),
  guide("baby-bottoms", "bottom", "Baby bottoms", "বেবি বটমস", T.babyBottoms),
];
