import { SIZE_TABLES } from "@/mocks/data/catalog/size-guides/size-tables";
import type { MeasurePoint, SizeDiagram } from "@/types/catalog/size-guide";
import type { MockSizeGuide } from "@/types/mocks/catalog-content";

const POINTS: Record<SizeDiagram, MeasurePoint[]> = {
  top: ["chest", "length", "shoulder", "sleeve"],
  bottom: ["waist", "hip", "inseam", "outseam"],
};

const guide = (
  id: string,
  diagram: SizeDiagram,
  title: string,
  sizes: MockSizeGuide["sizes"],
): MockSizeGuide => ({
  id,
  diagram,
  title,
  points: POINTS[diagram],
  sizes,
});

const T = SIZE_TABLES;

// Which guide a product opens: see helpers/size-guide-id.ts.
export const MOCK_SIZE_GUIDES: MockSizeGuide[] = [
  guide("men-tops", "top", "Men's tops", T.menTops),
  guide("men-bottoms", "bottom", "Men's bottoms", T.menBottoms),
  guide("women-tops", "top", "Women's tops and dresses", T.womenTops),
  guide("women-bottoms", "bottom", "Women's bottoms", T.womenBottoms),
  guide("kids-tops", "top", "Kids' tops and dresses", T.kidsTops),
  guide("kids-bottoms", "bottom", "Kids' bottoms", T.kidsBottoms),
  guide("baby-tops", "top", "Baby tops and dresses", T.babyTops),
  guide("baby-bottoms", "bottom", "Baby bottoms", T.babyBottoms),
];
