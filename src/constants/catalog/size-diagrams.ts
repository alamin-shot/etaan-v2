import type { DiagramShape, SizeDiagram } from "@/types/catalog/size-guide";

// Our own flat garment drawings with the measuring lines (D-221), 400×500 per view.
export const SIZE_DIAGRAM_SHAPES: Record<SizeDiagram, DiagramShape> = {
  top: {
    body: "M150 60Q200 84 250 60L322 92L372 252L332 268L300 172V440H100V172L68 268L28 252L78 92Z",
    front: "M150 60Q200 120 250 60M100 172L106 130M300 172L294 130",
    back: "M100 172L106 130M300 172L294 130",
    marks: [
      {
        point: "chest",
        view: "front",
        line: [100, 196, 300, 196],
        letter: [200, 182],
      },
      {
        point: "length",
        view: "back",
        line: [200, 74, 200, 440],
        letter: [222, 330],
      },
      {
        point: "shoulder",
        view: "back",
        line: [78, 104, 322, 104],
        letter: [140, 136],
      },
      {
        point: "sleeve",
        view: "front",
        line: [60, 86, 10, 246],
        letter: [16, 150],
      },
    ],
  },
  bottom: {
    body: "M118 50H282L302 470H216L200 172L184 470H98Z",
    front: "M117 78H283M200 78V172",
    back: "M117 78H283M140 108H178V146H140ZM222 108H260V146H222Z",
    marks: [
      {
        point: "waist",
        view: "front",
        line: [118, 50, 282, 50],
        letter: [200, 36],
      },
      {
        point: "hip",
        view: "front",
        line: [113, 150, 287, 150],
        letter: [150, 138],
      },
      {
        point: "inseam",
        view: "front",
        line: [200, 180, 200, 468],
        letter: [240, 340],
      },
      {
        point: "outseam",
        view: "back",
        line: [98, 50, 78, 470],
        letter: [66, 270],
      },
    ],
  },
};
